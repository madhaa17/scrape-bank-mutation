const puppeteer = require("puppeteer-extra");
const StealthPlugin = require("puppeteer-extra-plugin-stealth");
const AdblockerPlugin = require("puppeteer-extra-plugin-adblocker");
const fs = require("fs");
const path = require("path");
const prisma = require("../config/database");
const { decrypt } = require("../utils/encryption");

// Use stealth plugin to avoid detection
puppeteer.use(StealthPlugin());

// Use adblocker (optional, but helps with performance)
puppeteer.use(AdblockerPlugin({ blockTrackers: true }));

// In-memory browser store per scraping session
// NOTE: This is suitable for a single-node dev setup. For multi-instance
// deployments you would need a shared state or a different orchestration model.
const browserStore = new Map();

// Export browserStore for use in other modules (e.g., browser-stream.service.js)
module.exports.browserStore = browserStore;

async function launchBrowserForSession(sessionId) {
  const session = await prisma.scrapingSession.findUnique({
    where: { id: sessionId },
    include: { bank: true, user: true },
  });

  if (!session) {
    throw new Error("Scraping session not found");
  }

  if (!session.bank) {
    throw new Error("Bank is not associated with this session");
  }

  // Launch Puppeteer browser with stealth mode
  // Always headless when streaming (screenshots will be streamed to frontend)
  // Set PUPPETEER_HEADLESS=false only if you want to see the actual browser window
  const headlessMode = process.env.PUPPETEER_HEADLESS !== "false";
  const browser = await puppeteer.launch({
    headless: headlessMode,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
      "--disable-accelerated-2d-canvas",
      "--no-first-run",
      "--no-zygote",
      "--disable-gpu",
      "--start-maximized", // Start maximized so user can see it
    ],
    ignoreHTTPSErrors: true,
    defaultViewport: null, // Use full window size
  });

  const page = await browser.newPage();

  // Set realistic viewport and user agent to avoid bot detection
  // Only set viewport if not using defaultViewport: null
  if (headlessMode) {
    await page.setViewport({
      width: 1920,
      height: 1080,
      deviceScaleFactor: 1,
    });
  }

  // Set user agent to mimic real browser
  await page.setUserAgent(
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
  );

  // Set additional headers to appear more like a real browser
  await page.setExtraHTTPHeaders({
    "Accept-Language": "en-US,en;q=0.9",
    Accept:
      "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
  });
  await page.goto(session.bank.loginUrl, { waitUntil: "networkidle2" });

  browserStore.set(sessionId, { browser, page, bankId: session.bankId });

  const updated = await prisma.scrapingSession.update({
    where: { id: sessionId },
    data: {
      status: "LAUNCHED",
      browserSessionId: `browser-${Date.now()}`,
      currentStep: "launch_browser",
      startedAt: session.startedAt || new Date(),
    },
  });

  await prisma.sessionStep.create({
    data: {
      scrapingSessionId: sessionId,
      stepName: "launch_browser",
      stepOrder: 2,
      status: "COMPLETED",
      outputData: { loginUrl: session.bank.loginUrl },
    },
  });

  return updated;
}

async function loginToBank(sessionId) {
  try {
    console.log(`[loginToBank] Starting login for session ${sessionId}`);
    
    const session = await prisma.scrapingSession.findUnique({
      where: { id: sessionId },
      include: { bank: true },
    });

    if (!session) {
      throw new Error("Scraping session not found");
    }

    if (!session.bank) {
      throw new Error("Bank is not associated with this session");
    }

    console.log(`[loginToBank] Bank: ${session.bank.code} - ${session.bank.name}`);
    console.log(`[loginToBank] Login URL: ${session.bank.loginUrl}`);

    // Ensure browser is running for this session.
    // If it's not started yet (or was lost after a restart), launch it now.
    let storeEntry = browserStore.get(sessionId);
    if (!storeEntry) {
      console.log(`[loginToBank] Browser not found, launching...`);
      await launchBrowserForSession(sessionId);
      storeEntry = browserStore.get(sessionId);
      if (!storeEntry) {
        throw new Error("Failed to start browser for this session");
      }
      console.log(`[loginToBank] Browser launched successfully`);
    } else {
      console.log(`[loginToBank] Browser already running`);
    }

  const { page } = storeEntry;
  const selectors = session.bank.selectors || {};

  console.log(`[loginToBank] Selectors:`, JSON.stringify(selectors, null, 2));

  if (!selectors.username || !selectors.loginButton) {
    throw new Error(
      "Bank selectors are not fully configured (username and loginButton required)"
    );
  }

  const username = decrypt(session.encryptedUsername);
  const pin = session.encryptedPin ? decrypt(session.encryptedPin) : null;

  if (!username || !pin) {
    throw new Error("Username and PIN are required (decryption may have failed)");
  }

  console.log(
    `[loginToBank] Credentials decrypted, username length: ${username.length}`
  );

  // Always (re)open the login URL before trying to find selectors.
  // Many bank sites redirect or show intermediate pages.
  try {
    console.log(
      `[loginToBank] Navigating to login URL: ${session.bank.loginUrl}`
    );
    await page.goto(session.bank.loginUrl, {
      waitUntil: "networkidle2",
      timeout: 60000,
    });
    console.log(`[loginToBank] Login page loaded`);
  } catch (navErr) {
    console.error(`[loginToBank] Error loading login URL:`, navErr);
    throw new Error(`Failed to load bank login page: ${navErr.message}`);
  }

  // Ensure page is visible and focused
  await page.bringToFront();
  console.log(`[loginToBank] Page brought to front`);
  
  // Wait a bit for page to fully render
  await page.waitForTimeout(2000);
  console.log(`[loginToBank] Waited for page to stabilize`);
  
  // Verify page is loaded
  const currentUrl = page.url();
  const pageTitle = await page.title();
  console.log(`[loginToBank] Current page URL: ${currentUrl}`);
  console.log(`[loginToBank] Current page title: ${pageTitle}`);
  
  // Take screenshot for debugging (before automation starts)
  try {
    const screenshotDir = path.join(__dirname, '../../screenshots');
    if (!fs.existsSync(screenshotDir)) {
      fs.mkdirSync(screenshotDir, { recursive: true });
    }
    const screenshotPath = path.join(screenshotDir, `before-login-${sessionId}-${Date.now()}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`[loginToBank] Screenshot saved (before automation): ${screenshotPath}`);
  } catch (screenshotErr) {
    console.warn(`[loginToBank] Failed to save screenshot:`, screenshotErr);
  }

  // Helper function to find alternative selectors
  const findAlternativeSelectors = async () => {
    try {
      const foundSelectors = await page.evaluate(() => {
        const inputs = Array.from(document.querySelectorAll('input[type="text"], input[type="password"], input:not([type])'));
        return inputs.map(input => ({
          name: input.name || '',
          id: input.id || '',
          placeholder: input.placeholder || '',
          className: input.className || '',
          selector: input.name ? `input[name="${input.name}"]` : 
                    input.id ? `#${input.id}` : 
                    input.className ? `.${input.className.split(' ')[0]}` : null
        })).filter(s => s.selector);
      });
      return foundSelectors;
    } catch (e) {
      return [];
    }
  };

  // Fill login form - username
  try {
    console.log(
      `[loginToBank] Waiting for username selector: ${selectors.username}`
    );
    
    // Try multiple wait strategies
    let usernameSelector = selectors.username;
    try {
      await page.waitForSelector(usernameSelector, { timeout: 10000 });
      console.log(`[loginToBank] Primary selector found: ${usernameSelector}`);
    } catch (waitErr) {
      console.warn(`[loginToBank] Primary selector not found, trying alternatives...`);
      
      // Try common BCA selectors (updated based on actual HTML)
      const alternativeSelectors = [
        'input[name="txt_user_id"]',
        'input#txt_user_id',
        'input[name="user_id"]',
        'input[name="userId"]',
        'input[name="username"]',
        'input[name="user"]',
        'input#user_id',
        'input#userId',
        'input#username',
        'input[placeholder*="user" i]',
        'input[placeholder*="id" i]',
        'input[type="text"]',
      ];

      let found = false;
      for (const altSelector of alternativeSelectors) {
        try {
          await page.waitForSelector(altSelector, { timeout: 3000 });
          console.log(`[loginToBank] Found alternative selector: ${altSelector}`);
          usernameSelector = altSelector;
          found = true;
          break;
        } catch (e) {
          // Continue to next selector
        }
      }

      if (!found) {
        // Try to find all input fields and suggest
        const availableInputs = await findAlternativeSelectors();
        console.error(`[loginToBank] Available input fields:`, JSON.stringify(availableInputs, null, 2));
        
        // Take screenshot for debugging and save to file
        try {
          const screenshotDir = path.join(__dirname, '../../screenshots');
          if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
          }
          const screenshotPath = path.join(screenshotDir, `error-${sessionId}-${Date.now()}.png`);
          await page.screenshot({ path: screenshotPath, fullPage: true });
          console.error(`[loginToBank] Screenshot saved to: ${screenshotPath}`);
        } catch (screenshotErr) {
          console.error(`[loginToBank] Failed to save screenshot:`, screenshotErr);
        }
        
        console.error(`[loginToBank] Selector not found. Page title: ${await page.title()}`);
        console.error(`[loginToBank] Page URL: ${page.url()}`);
        
        throw new Error(
          `Username selector not found. Available inputs: ${JSON.stringify(availableInputs.map(i => i.selector))}`
        );
      }
    }
    
    console.log(`[loginToBank] Username selector found: ${usernameSelector}, typing...`);
    
    // Focus on the field first
    await page.focus(usernameSelector);
    await page.waitForTimeout(500);
    console.log(`[loginToBank] Username field focused`);
    
    // Clear field first, then type
    await page.click(usernameSelector, { clickCount: 3 }); // Select all
    await page.waitForTimeout(300);
    await page.keyboard.press('Backspace'); // Clear any existing text
    await page.waitForTimeout(300);
    
    // Type username character by character with delay
    await page.type(usernameSelector, username, { delay: 50 });
    await page.waitForTimeout(500);
    
    // Verify the value was entered
    const enteredUsername = await page.$eval(usernameSelector, el => el.value);
    console.log(`[loginToBank] Username entered: ${enteredUsername ? 'Yes' : 'No'} (length: ${enteredUsername?.length || 0})`);
    
    // Take screenshot after username is entered
    try {
      const screenshotDir = path.join(__dirname, '../../screenshots');
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }
      const screenshotPath = path.join(screenshotDir, `after-username-${sessionId}-${Date.now()}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`[loginToBank] Screenshot saved (after username): ${screenshotPath}`);
    } catch (screenshotErr) {
      console.warn(`[loginToBank] Failed to save screenshot:`, screenshotErr);
    }
  } catch (err) {
    console.error(`[loginToBank] Error with username field:`, err);
    throw new Error(`Failed to fill username field: ${err.message}`);
  }

    // Use PIN as password if password selector exists, otherwise use PIN selector
    try {
      let pinSelector = null;
      
      if (selectors.password) {
        // PIN is used as password field
        console.log(
          `[loginToBank] Trying password selector: ${selectors.password}`
        );
        try {
          await page.waitForSelector(selectors.password, { timeout: 10000 });
          pinSelector = selectors.password;
          console.log(`[loginToBank] Password selector found: ${pinSelector}`);
        } catch (e) {
          console.warn(`[loginToBank] Password selector not found, trying alternatives...`);
        }
      }
      
      // Try alternative password/PIN selectors if primary not found (updated for BCA)
      if (!pinSelector) {
        const alternativePinSelectors = [
          'input[name="txt_pswd"]',
          'input#txt_pswd',
          'input[name="pswd"]',
          'input[name="password"]',
          'input[name="pin"]',
          'input[type="password"]',
          'input#pswd',
          'input#password',
          'input#pin',
          'input[placeholder*="password" i]',
          'input[placeholder*="pin" i]',
          'input[placeholder*="kata sandi" i]',
        ];

        for (const altSelector of alternativePinSelectors) {
          try {
            await page.waitForSelector(altSelector, { timeout: 3000 });
            console.log(`[loginToBank] Found alternative PIN selector: ${altSelector}`);
            pinSelector = altSelector;
            break;
          } catch (e) {
            // Continue to next selector
          }
        }
      }

      if (!pinSelector) {
        if (selectors.pin) {
          try {
            await page.waitForSelector(selectors.pin, { timeout: 10000 });
            pinSelector = selectors.pin;
            console.log(`[loginToBank] PIN selector found: ${pinSelector}`);
          } catch (e) {
            console.error(`[loginToBank] PIN selector also not found`);
          }
        }
      }

      if (!pinSelector) {
        const availableInputs = await findAlternativeSelectors();
        console.error(`[loginToBank] Available password/PIN inputs:`, JSON.stringify(availableInputs, null, 2));
        throw new Error(
          `PIN/password selector not found. Available inputs: ${JSON.stringify(availableInputs.map(i => i.selector))}`
        );
      }

      // Focus on the PIN field first
      await page.focus(pinSelector);
      await page.waitForTimeout(500);
      console.log(`[loginToBank] PIN field focused`);
      
      // Clear field first, then type
      await page.click(pinSelector, { clickCount: 3 }); // Select all
      await page.waitForTimeout(300);
      await page.keyboard.press('Backspace'); // Clear any existing text
      await page.waitForTimeout(300);
      
      // Type PIN character by character with delay
      await page.type(pinSelector, pin, { delay: 50 });
      await page.waitForTimeout(500);
      
      // Verify the value was entered (but don't log the actual PIN)
      const enteredPin = await page.$eval(pinSelector, el => el.value);
      console.log(`[loginToBank] PIN entered: ${enteredPin ? 'Yes' : 'No'} (length: ${enteredPin?.length || 0})`);
      
      // Take screenshot after PIN is entered
      try {
        const screenshotDir = path.join(__dirname, '../../screenshots');
        if (!fs.existsSync(screenshotDir)) {
          fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const screenshotPath = path.join(screenshotDir, `after-pin-${sessionId}-${Date.now()}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`[loginToBank] Screenshot saved (after PIN): ${screenshotPath}`);
      } catch (screenshotErr) {
        console.warn(`[loginToBank] Failed to save screenshot:`, screenshotErr);
      }
    } catch (err) {
      console.error(`[loginToBank] Error with PIN/password field:`, err);
      throw new Error(`Failed to fill PIN field: ${err.message}`);
    }

    try {
      let loginButtonSelector = selectors.loginButton;
      
      try {
        await page.waitForSelector(loginButtonSelector, { timeout: 10000 });
        console.log(`[loginToBank] Login button selector found: ${loginButtonSelector}`);
      } catch (e) {
        console.warn(`[loginToBank] Primary login button not found, trying alternatives...`);
        
        // Try alternative login button selectors (updated for BCA)
        const alternativeButtonSelectors = [
          'input#btnSubmit',
          'input[type="submit"]',
          'button[type="submit"]',
          'input[value*="login" i]',
          'input[value*="masuk" i]',
          'input[value*="LOGIN" i]',
          'button:contains("Login")',
          'button:contains("Masuk")',
          'input[class*="submit" i]',
          'button[class*="submit" i]',
          'input[class*="login" i]',
          'button[class*="login" i]',
        ];

        let found = false;
        for (const altSelector of alternativeButtonSelectors) {
          try {
            await page.waitForSelector(altSelector, { timeout: 3000 });
            console.log(`[loginToBank] Found alternative login button: ${altSelector}`);
            loginButtonSelector = altSelector;
            found = true;
            break;
          } catch (e) {
            // Continue to next selector
          }
        }

        if (!found) {
          // Try to find buttons/inputs on the page
          const availableButtons = await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('input[type="submit"], button, input[type="button"]'));
            return buttons.map(btn => ({
              type: btn.type || 'button',
              value: btn.value || btn.textContent || '',
              className: btn.className || '',
              id: btn.id || '',
              selector: btn.type === 'submit' ? `input[type="submit"]` :
                       btn.id ? `#${btn.id}` :
                       btn.className ? `.${btn.className.split(' ')[0]}` : null
            })).filter(b => b.selector);
          });
          console.error(`[loginToBank] Available buttons:`, JSON.stringify(availableButtons, null, 2));
          throw new Error(
            `Login button not found. Available buttons: ${JSON.stringify(availableButtons.map(b => b.selector || b.value))}`
          );
        }
      }

      console.log(`[loginToBank] Clicking login button: ${loginButtonSelector}`);
      
      // Wait a bit before clicking
      await page.waitForTimeout(1000);
      
      // Scroll button into view if needed
      await page.evaluate((selector) => {
        const element = document.querySelector(selector);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, loginButtonSelector);
      await page.waitForTimeout(500);
      
      // Click the button
      await page.click(loginButtonSelector, { delay: 100 });
      console.log(`[loginToBank] Login button clicked`);
      
      // Wait a bit after clicking
      await page.waitForTimeout(1000);
    } catch (err) {
      console.error(`[loginToBank] Error clicking login button:`, err);
      throw new Error(`Failed to click login button: ${err.message}`);
    }

    // Wait for navigation / logged-in state
    console.log(`[loginToBank] Waiting for navigation after login...`);
    const urlBeforeLogin = page.url();
    console.log(`[loginToBank] URL before login: ${urlBeforeLogin}`);
    
    try {
      // Wait for navigation or page change with multiple strategies
      await Promise.race([
        // Strategy 1: Wait for navigation
        page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 20000 }).catch(() => null),
        // Strategy 2: Wait for URL to change
        page.waitForFunction(
          (beforeUrl) => {
            const currentUrl = window.location.href;
            return currentUrl !== beforeUrl;
          },
          { timeout: 20000 },
          urlBeforeLogin
        ).catch(() => null),
        // Strategy 3: Wait for login form to disappear (login successful)
        page.waitForFunction(
          () => {
            // Check if login form elements are gone
            const usernameField = document.querySelector('input[name="txt_user_id"]');
            const pinField = document.querySelector('input[name="txt_pswd"]');
            const loginButton = document.querySelector('input#btnSubmit');
            // If these elements are gone, login likely succeeded
            return !usernameField || !pinField || !loginButton;
          },
          { timeout: 20000 }
        ).catch(() => null),
        // Strategy 4: Wait for dashboard/authentication page elements to appear
        page.waitForFunction(
          () => {
            // Look for elements that appear after successful login
            const hasMenuLinks = document.querySelectorAll('a[onclick*="goToPage"]').length > 0;
            const hasHistoriLink = Array.from(document.querySelectorAll('a')).some(a => 
              a.textContent?.includes('Histori') || a.getAttribute('onclick')?.includes('history')
            );
            return hasMenuLinks || hasHistoriLink;
          },
          { timeout: 20000 }
        ).catch(() => null),
        // Fallback: Just wait a reasonable time
        page.waitForTimeout(10000)
      ]);
      
      console.log(`[loginToBank] Navigation wait completed`);
    } catch (navErr) {
      console.warn(`[loginToBank] Navigation wait timeout, continuing anyway...`, navErr.message);
    }
    
    // Wait a bit more for page to fully load
    await page.waitForTimeout(2000);
    
    // Check if login was successful by verifying we're not on login page anymore
    const urlAfterLogin = page.url();
    const pageTitleAfterLogin = await page.title();
    console.log(`[loginToBank] Current URL after login: ${urlAfterLogin}`);
    console.log(`[loginToBank] Page title after login: ${pageTitleAfterLogin}`);
    
    // Check if login form still exists (login failed)
    const loginFormStillExists = await page.evaluate(() => {
      const usernameField = document.querySelector('input[name="txt_user_id"]');
      const pinField = document.querySelector('input[name="txt_pswd"]');
      const loginButton = document.querySelector('input#btnSubmit');
      return !!(usernameField && pinField && loginButton);
    });
    
    // Check if we're still on login page (login failed)
    const isStillOnLoginPage = loginFormStillExists || 
                                (urlAfterLogin === urlBeforeLogin && 
                                 !urlAfterLogin.includes('/authentication.do'));
    
    if (isStillOnLoginPage) {
      // Take screenshot to see what's on the page
      try {
        const screenshotDir = path.join(__dirname, '../../screenshots');
        if (!fs.existsSync(screenshotDir)) {
          fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const stuckScreenshot = path.join(screenshotDir, `login-stuck-${sessionId}-${Date.now()}.jpeg`);
        await page.screenshot({ path: stuckScreenshot, type: 'jpeg', quality: 80, fullPage: true });
        console.error(`[loginToBank] Login appears to have failed - still on login page. Screenshot: ${stuckScreenshot}`);
      } catch (screenshotErr) {
        console.error(`[loginToBank] Failed to save screenshot:`, screenshotErr);
      }
      
      // Check for error messages on the page
      const errorMessages = await page.evaluate(() => {
        const errorTexts = [];
        // Look for common error indicators
        const errorSelectors = [
          '.error', '.alert', '.warning', '[class*="error" i]', '[class*="alert" i]',
          'font[color="red"]', 'font[color="#ff0000"]', 'td[style*="color:red" i]'
        ];
        errorSelectors.forEach(sel => {
          try {
            const elements = document.querySelectorAll(sel);
            elements.forEach(el => {
              const text = el.textContent?.trim();
              if (text && text.length > 0) {
                errorTexts.push(text);
              }
            });
          } catch (e) {}
        });
        return errorTexts;
      });
      
      if (errorMessages.length > 0) {
        console.error(`[loginToBank] Error messages found on page:`, errorMessages);
        throw new Error(`Login failed. Error messages: ${errorMessages.join(', ')}`);
      }
      
      // Wait a bit more and check again
      await page.waitForTimeout(3000);
      const finalUrl = page.url();
      if (finalUrl === urlAfterLogin && !finalUrl.includes('/authentication.do')) {
        throw new Error(`Login appears to have failed - still on login page after waiting. URL: ${finalUrl}`);
      }
    }
    
    // Navigate to authentication.do page after successful login
    if (!urlAfterLogin.includes('/authentication.do')) {
      console.log(`[loginToBank] Navigating to authentication.do page...`);
      try {
        // Construct the authentication URL from baseUrl
        const authUrl = session.bank.baseUrl 
          ? `${session.bank.baseUrl}/authentication.do`
          : `${session.bank.loginUrl.replace(/\/[^/]*$/, '')}/authentication.do`;
        
        console.log(`[loginToBank] Navigating to: ${authUrl}`);
        await page.goto(authUrl, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.waitForTimeout(3000); // Wait for page to stabilize
        
        // Verify we're on authentication.do page
        const verifyUrl = page.url();
        console.log(`[loginToBank] Verification URL: ${verifyUrl}`);
        
        if (verifyUrl.includes('/authentication.do')) {
          console.log(`[loginToBank] Successfully navigated to authentication.do`);
        } else {
          console.warn(`[loginToBank] Navigation may have failed. Expected authentication.do, got: ${verifyUrl}`);
        }
      } catch (navErr) {
        console.error(`[loginToBank] Failed to navigate to authentication.do:`, navErr);
        // Don't throw error, continue with current page
        console.warn(`[loginToBank] Continuing with current page: ${page.url()}`);
      }
    } else {
      console.log(`[loginToBank] Already on authentication.do page`);
    }
    
    // Final verification - take screenshot of authentication page
    try {
      const screenshotDir = path.join(__dirname, '../../screenshots');
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }
      const authScreenshot = path.join(screenshotDir, `auth-page-${sessionId}-${Date.now()}.jpeg`);
      await page.screenshot({ path: authScreenshot, type: 'jpeg', quality: 80, fullPage: true });
      console.log(`[loginToBank] Authentication page screenshot saved: ${authScreenshot}`);
    } catch (screenshotErr) {
      console.warn(`[loginToBank] Failed to save screenshot:`, screenshotErr);
    }

    const updated = await prisma.scrapingSession.update({
      where: { id: sessionId },
      data: {
        status: "LOGGED_IN",
        currentStep: "login_bank",
      },
    });

    await prisma.sessionStep.create({
      data: {
        scrapingSessionId: sessionId,
        stepName: "login_bank",
        stepOrder: 3,
        status: "COMPLETED",
        inputData: { usernameMasked: username?.slice(0, 3) + "***" },
      },
    });

    console.log(`[loginToBank] Login completed successfully`);
    return updated;
  } catch (error) {
    console.error(`[loginToBank] Error in loginToBank:`, error);
    console.error(`[loginToBank] Stack:`, error.stack);
    
    // Update session status to FAILED
    try {
      await prisma.scrapingSession.update({
        where: { id: sessionId },
        data: {
          status: "FAILED",
          errorMessage: error.message,
          errorStep: "login_bank",
        },
      });
    } catch (updateError) {
      console.error(`[loginToBank] Failed to update session status:`, updateError);
    }
    
    throw error;
  }
}

async function scrapeTransactions(sessionId, { dateFrom, dateTo } = {}) {
  console.log(`[scrapeTransactions] Starting scrape for session ${sessionId}`);
  console.log(`[scrapeTransactions] Date range: ${dateFrom} to ${dateTo}`);
  
  const session = await prisma.scrapingSession.findUnique({
    where: { id: sessionId },
    include: { bank: true },
  });

  if (!session) {
    throw new Error("Scraping session not found");
  }

  if (!session.bank) {
    throw new Error("Bank is not associated with this session");
  }

  const storeEntry = browserStore.get(sessionId);
  if (!storeEntry) {
    throw new Error("Browser is not started for this session");
  }

  const { page } = storeEntry;
  const selectors = session.bank.selectors || {};

  await page.bringToFront();
  
  // Log current page state
  let currentUrl = page.url();
  let pageTitle = await page.title();
  console.log(`[scrapeTransactions] Current URL: ${currentUrl}`);
  console.log(`[scrapeTransactions] Page title: ${pageTitle}`);

  // Wait a bit for page to stabilize
  await page.waitForTimeout(2000);

  // Step 1: Click "Histori Transaksi" link to show history form
  // Note: URL stays at authentication.do, only page content changes
  console.log(`[scrapeTransactions] Clicking "Histori Transaksi" link...`);
  console.log(`[scrapeTransactions] Current URL: ${currentUrl}`);
  
  // Check if history form is already visible
  let historyFormVisible = false;
  try {
    await page.waitForSelector('input[type="radio"][name="value(periode)"]', { timeout: 2000 });
    historyFormVisible = true;
    console.log(`[scrapeTransactions] History form already visible`);
  } catch (e) {
    console.log(`[scrapeTransactions] History form not visible, need to click link`);
  }
  
  if (!historyFormVisible) {
    // Take screenshot before clicking for debugging
    try {
      const screenshotDir = path.join(__dirname, '../../screenshots');
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }
      const beforeClickScreenshot = path.join(screenshotDir, `before-click-history-${sessionId}-${Date.now()}.jpeg`);
      await page.screenshot({ path: beforeClickScreenshot, type: 'jpeg', quality: 80, fullPage: true });
      console.log(`[scrapeTransactions] Screenshot saved before clicking: ${beforeClickScreenshot}`);
    } catch (screenshotErr) {
      console.warn(`[scrapeTransactions] Failed to save screenshot:`, screenshotErr);
    }
    
    try {
      // Check for frames first
      const frames = page.frames();
      console.log(`[scrapeTransactions] Found ${frames.length} frames on page`);
      
      // First, get detailed information about all links and elements on the main page
      const pageInfo = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a'));
        const allElements = Array.from(document.querySelectorAll('*'));
        
        return {
          links: links.map((link, idx) => ({
            index: idx,
            text: link.textContent?.trim() || '',
            onclick: link.getAttribute('onclick') || '',
            href: link.getAttribute('href') || '',
            innerHTML: link.innerHTML?.substring(0, 150) || '',
            tagName: link.tagName,
            parentTag: link.parentElement?.tagName || '',
            parentText: link.parentElement?.textContent?.trim().substring(0, 100) || '',
          })),
          elementsWithHistory: allElements
            .filter(el => {
              const onclick = el.getAttribute('onclick') || '';
              const text = el.textContent?.trim() || '';
              return onclick.includes('history') || text.toLowerCase().includes('histori');
            })
            .map((el, idx) => ({
              index: idx,
              tagName: el.tagName,
              text: el.textContent?.trim().substring(0, 100) || '',
              onclick: el.getAttribute('onclick') || '',
              innerHTML: el.innerHTML?.substring(0, 150) || '',
            })),
          hasGoToPageFunction: typeof goToPage === 'function',
        };
      });
      
      console.log(`[scrapeTransactions] Found ${pageInfo.links.length} links on main page`);
      console.log(`[scrapeTransactions] Found ${pageInfo.elementsWithHistory.length} elements with 'history' or 'histori'`);
      console.log(`[scrapeTransactions] goToPage function available: ${pageInfo.hasGoToPageFunction}`);
      
      // Check frames for links too
      let frameLinks = [];
      for (let i = 0; i < frames.length; i++) {
        try {
          const frameInfo = await frames[i].evaluate(() => {
            const links = Array.from(document.querySelectorAll('a'));
            return links.map(link => ({
              text: link.textContent?.trim() || '',
              onclick: link.getAttribute('onclick') || '',
              href: link.getAttribute('href') || '',
            }));
          });
          if (frameInfo.length > 0) {
            console.log(`[scrapeTransactions] Frame ${i} has ${frameInfo.length} links`);
            frameLinks.push({ frameIndex: i, links: frameInfo });
          }
        } catch (e) {
          // Frame might not be accessible
          console.log(`[scrapeTransactions] Frame ${i} not accessible: ${e.message}`);
        }
      }
      
      // Log first few relevant links
      const relevantLinks = pageInfo.links.filter(link => 
        link.text.toLowerCase().includes('histori') ||
        link.text.toLowerCase().includes('transaksi') ||
        link.onclick.includes('history') ||
        link.innerHTML.toLowerCase().includes('histori')
      );
      console.log(`[scrapeTransactions] Relevant links (first 10):`, JSON.stringify(relevantLinks.slice(0, 10), null, 2));
      
      // Log ALL links with onclick containing 'history'
      const allHistoryLinks = pageInfo.links.filter(link => link.onclick.includes('history'));
      console.log(`[scrapeTransactions] All links with 'history' in onclick (${allHistoryLinks.length}):`, 
        JSON.stringify(allHistoryLinks.map(l => ({ text: l.text.substring(0, 50), onclick: l.onclick.substring(0, 100) })), null, 2));
      
      let linkFound = false;
      
      // Strategy 0: Directly use goToPage function if available (fastest)
      if (!linkFound && pageInfo.hasGoToPageFunction) {
        console.log(`[scrapeTransactions] Strategy 0: Using goToPage function directly...`);
        try {
          const goToPageResult = await page.evaluate(() => {
            if (typeof goToPage === 'function') {
              try {
                goToPage('history.do?value(actions)=history');
                return true;
              } catch (e) {
                console.error('Error calling goToPage:', e);
                return false;
              }
            }
            return false;
          });
          
          if (goToPageResult) {
            console.log(`[scrapeTransactions] ✅ Called goToPage function directly`);
            linkFound = true;
          } else {
            console.warn(`[scrapeTransactions] ⚠️ goToPage function call failed`);
          }
        } catch (goToPageErr) {
          console.warn(`[scrapeTransactions] goToPage strategy failed:`, goToPageErr.message);
        }
      }
      
      // Strategy 0.5: Try goToPage in frames
      if (!linkFound && frames.length > 0) {
        console.log(`[scrapeTransactions] Strategy 0.5: Trying goToPage in frames...`);
        for (let i = 0; i < frames.length; i++) {
          try {
            const frameHasGoToPage = await frames[i].evaluate(() => typeof goToPage === 'function');
            if (frameHasGoToPage) {
              console.log(`[scrapeTransactions] Frame ${i} has goToPage function`);
              const result = await frames[i].evaluate(() => {
                try {
                  goToPage('history.do?value(actions)=history');
                  return true;
                } catch (e) {
                  return false;
                }
              });
              if (result) {
                console.log(`[scrapeTransactions] ✅ Called goToPage in frame ${i}`);
                linkFound = true;
                break;
              }
            }
          } catch (e) {
            // Continue to next frame
          }
        }
      }
      
      // Strategy 1: Find link by onclick containing exact match 'history.do?value(actions)=history' (main page)
      if (!linkFound) {
        console.log(`[scrapeTransactions] Strategy 1: Finding link by exact onclick match on main page...`);
        try {
          const exactMatchLink = await page.evaluate(() => {
            const links = Array.from(document.querySelectorAll('a'));
            for (const link of links) {
              const onclick = link.getAttribute('onclick') || '';
              if (onclick.includes('history.do?value(actions)=history')) {
                return {
                  onclick: onclick,
                  text: link.textContent?.trim() || '',
                };
              }
            }
            return null;
          });
          
          if (exactMatchLink) {
            console.log(`[scrapeTransactions] Found exact match link: ${exactMatchLink.text.substring(0, 50)}`);
            console.log(`[scrapeTransactions] Executing onclick: ${exactMatchLink.onclick.substring(0, 200)}`);
            
            const executed = await page.evaluate((onclickHandler) => {
              try {
                eval(onclickHandler);
                return true;
              } catch (e) {
                console.error('Error executing onclick:', e);
                return false;
              }
            }, exactMatchLink.onclick);
            
            if (executed) {
              console.log(`[scrapeTransactions] ✅ Executed onclick handler`);
              linkFound = true;
            } else {
              console.warn(`[scrapeTransactions] ⚠️ Failed to execute onclick handler`);
            }
          }
        } catch (err) {
          console.warn(`[scrapeTransactions] Strategy 1 failed:`, err.message);
        }
      }
      
      // Strategy 1.5: Find link in frames
      if (!linkFound && frames.length > 0) {
        console.log(`[scrapeTransactions] Strategy 1.5: Finding link in frames...`);
        for (let i = 0; i < frames.length; i++) {
          try {
            const frameLink = await frames[i].evaluate(() => {
              const links = Array.from(document.querySelectorAll('a'));
              for (const link of links) {
                const onclick = link.getAttribute('onclick') || '';
                if (onclick.includes('history.do?value(actions)=history')) {
                  return {
                    onclick: onclick,
                    text: link.textContent?.trim() || '',
                  };
                }
              }
              return null;
            });
            
            if (frameLink) {
              console.log(`[scrapeTransactions] Found link in frame ${i}: ${frameLink.text.substring(0, 50)}`);
              const executed = await frames[i].evaluate((onclickHandler) => {
                try {
                  eval(onclickHandler);
                  return true;
                } catch (e) {
                  return false;
                }
              }, frameLink.onclick);
              
              if (executed) {
                console.log(`[scrapeTransactions] ✅ Executed onclick in frame ${i}`);
                linkFound = true;
                break;
              }
            }
          } catch (e) {
            // Continue to next frame
          }
        }
      }
      
      // Strategy 2: Find and click link by text content using XPath
      if (!linkFound) {
        console.log(`[scrapeTransactions] Strategy 2: Finding link by text content with XPath...`);
        try {
          // Use XPath to find link containing "Histori Transaksi"
          const xpath = "//a[contains(text(), 'Histori Transaksi')] | //a[contains(., 'Histori Transaksi')] | //font[contains(text(), 'Histori Transaksi')]/parent::a | //a[contains(@onclick, 'history.do')]";
          const linkElements = await page.$x(xpath);
          
          if (linkElements.length > 0) {
            console.log(`[scrapeTransactions] Found ${linkElements.length} link(s) using XPath`);
            
            for (const linkElement of linkElements) {
              const linkInfo = await page.evaluate((el) => {
                return {
                  text: el.textContent?.trim() || '',
                  onclick: el.getAttribute('onclick') || '',
                  tagName: el.tagName,
                };
              }, linkElement);
              
              console.log(`[scrapeTransactions] Link found: ${linkInfo.text.substring(0, 50)}, onclick: ${linkInfo.onclick.substring(0, 100)}`);
              
              // Try to execute onclick if available
              if (linkInfo.onclick) {
                console.log(`[scrapeTransactions] Executing onclick handler: ${linkInfo.onclick.substring(0, 200)}`);
                await page.evaluate((el) => {
                  const onclick = el.getAttribute('onclick');
                  if (onclick) {
                    try {
                      eval(onclick);
                      return true;
                    } catch (e) {
                      console.error('Error executing onclick:', e);
                      return false;
                    }
                  }
                  return false;
                }, linkElement);
                console.log(`[scrapeTransactions] ✅ Executed onclick handler`);
                linkFound = true;
                break;
              } else {
                // Try to click the link
                console.log(`[scrapeTransactions] Clicking link directly (no onclick handler)`);
                await linkElement.click();
                console.log(`[scrapeTransactions] ✅ Clicked link directly`);
                linkFound = true;
                break;
              }
            }
          }
        } catch (xpathErr) {
          console.warn(`[scrapeTransactions] XPath strategy failed:`, xpathErr.message);
        }
      }
      
      // Strategy 3: Find link by onclick attribute and execute (all history links)
      if (!linkFound) {
        console.log(`[scrapeTransactions] Strategy 3: Finding link by onclick attribute (all history links)...`);
        try {
          // Find all links with onclick containing "history"
          const linksWithHistory = await page.$$eval('a[onclick*="history"]', (links) => {
            return links.map((link, idx) => ({
              index: idx,
              onclick: link.getAttribute('onclick') || '',
              text: link.textContent?.trim() || '',
            }));
          });
          
          console.log(`[scrapeTransactions] Found ${linksWithHistory.length} links with onclick containing 'history'`);
          
          // Find the one with "history.do?value(actions)=history" or contains "Histori Transaksi"
          const historyLink = linksWithHistory.find(link => 
            link.onclick.includes('history.do?value(actions)=history') ||
            link.text.toLowerCase().includes('histori transaksi')
          );
          
          if (historyLink) {
            console.log(`[scrapeTransactions] Found matching history link, executing onclick: ${historyLink.onclick.substring(0, 200)}`);
            
            const executed = await page.evaluate((onclickHandler) => {
              try {
                eval(onclickHandler);
                return true;
              } catch (e) {
                console.error('Error executing onclick:', e);
                return false;
              }
            }, historyLink.onclick);
            
            if (executed) {
              console.log(`[scrapeTransactions] ✅ Executed onclick handler`);
              linkFound = true;
            } else {
              console.warn(`[scrapeTransactions] ⚠️ Failed to execute onclick handler`);
            }
          } else if (linksWithHistory.length > 0) {
            // Fallback: try first link
            const firstLink = linksWithHistory[0];
            console.log(`[scrapeTransactions] No exact match, trying first link: ${firstLink.onclick.substring(0, 200)}`);
            
            const executed = await page.evaluate((onclickHandler) => {
              try {
                eval(onclickHandler);
                return true;
              } catch (e) {
                console.error('Error executing onclick:', e);
                return false;
              }
            }, firstLink.onclick);
            
            if (executed) {
              console.log(`[scrapeTransactions] ✅ Executed onclick handler`);
              linkFound = true;
            }
          }
        } catch (onclickErr) {
          console.warn(`[scrapeTransactions] Onclick strategy failed:`, onclickErr.message);
        }
      }
      
      // Strategy 4: Find link by text in table cells (td, tr, etc.)
      if (!linkFound) {
        console.log(`[scrapeTransactions] Strategy 4: Finding link in table cells...`);
        try {
          // Look for links inside table cells that contain "Histori Transaksi"
          const tableLinks = await page.$$eval('td a, tr a', (links) => {
            return links
              .map((link, idx) => ({
                index: idx,
                text: link.textContent?.trim() || '',
                onclick: link.getAttribute('onclick') || '',
                parentText: link.parentElement?.textContent?.trim() || '',
              }))
              .filter(link => 
                link.text.toLowerCase().includes('histori') ||
                link.parentText.toLowerCase().includes('histori') ||
                link.onclick.includes('history')
              );
          });
          
          console.log(`[scrapeTransactions] Found ${tableLinks.length} table links with 'histori'`);
          
          if (tableLinks.length > 0) {
            // Get the actual link element
            const linkIndex = tableLinks[0].index;
            const linkElement = await page.$$('td a, tr a');
            
            if (linkElement[linkIndex]) {
              const onclick = await page.evaluate((el) => el.getAttribute('onclick') || '', linkElement[linkIndex]);
              
              if (onclick) {
                await page.evaluate((el) => {
                  const onclick = el.getAttribute('onclick');
                  eval(onclick);
                }, linkElement[linkIndex]);
                console.log(`[scrapeTransactions] Executed onclick from table link`);
                linkFound = true;
              } else {
                await linkElement[linkIndex].click();
                console.log(`[scrapeTransactions] Clicked table link`);
                linkFound = true;
              }
            }
          }
        } catch (tableErr) {
          console.warn(`[scrapeTransactions] Table link strategy failed:`, tableErr.message);
        }
      }
      
      // Strategy 5: Try JavaScript goToPage function directly
      if (!linkFound && pageInfo.hasGoToPageFunction) {
        console.log(`[scrapeTransactions] Strategy 5: Using goToPage function...`);
        try {
          const goToPageResult = await page.evaluate(() => {
            if (typeof goToPage === 'function') {
              try {
                goToPage('history.do?value(actions)=history');
                return true;
              } catch (e) {
                console.error('Error calling goToPage:', e);
                return false;
              }
            }
            return false;
          });
          
          if (goToPageResult) {
            console.log(`[scrapeTransactions] ✅ Called goToPage function`);
            linkFound = true;
          } else {
            console.warn(`[scrapeTransactions] ⚠️ goToPage function call failed`);
          }
        } catch (goToPageErr) {
          console.warn(`[scrapeTransactions] goToPage strategy failed:`, goToPageErr.message);
        }
      }
      
      // Strategy 6: Try to find and click any element with "Histori Transaksi" text
      if (!linkFound) {
        console.log(`[scrapeTransactions] Strategy 6: Finding any element with 'Histori Transaksi' text...`);
        try {
          const elements = await page.$$eval('*', (elements) => {
            return elements
              .map((el, idx) => ({
                index: idx,
                tagName: el.tagName,
                text: el.textContent?.trim() || '',
                onclick: el.getAttribute('onclick') || '',
              }))
              .filter(el => 
                el.text.toLowerCase().includes('histori transaksi') ||
                (el.onclick && el.onclick.includes('history'))
              )
              .slice(0, 5);
          });
          
          console.log(`[scrapeTransactions] Found ${elements.length} elements with 'Histori Transaksi'`);
          
          if (elements.length > 0) {
            // Try to find the clickable parent (a tag or element with onclick)
            for (const elemInfo of elements) {
              const clickableParent = await page.evaluate((index) => {
                const allElements = Array.from(document.querySelectorAll('*'));
                const elem = allElements[index];
                
                // Find parent <a> tag or element with onclick
                let current = elem;
                while (current && current !== document.body) {
                  if (current.tagName === 'A' || current.getAttribute('onclick')) {
                    return {
                      tagName: current.tagName,
                      onclick: current.getAttribute('onclick') || '',
                      text: current.textContent?.trim().substring(0, 50) || '',
                    };
                  }
                  current = current.parentElement;
                }
                return null;
              }, elemInfo.index);
              
              if (clickableParent && clickableParent.onclick) {
                await page.evaluate((index) => {
                  const allElements = Array.from(document.querySelectorAll('*'));
                  const elem = allElements[index];
                  let current = elem;
                  while (current && current !== document.body) {
                    if (current.tagName === 'A' || current.getAttribute('onclick')) {
                      const onclick = current.getAttribute('onclick');
                      if (onclick) {
                        eval(onclick);
                      } else if (current.tagName === 'A') {
                        current.click();
                      }
                      return;
                    }
                    current = current.parentElement;
                  }
                }, elemInfo.index);
                
                console.log(`[scrapeTransactions] Clicked parent element`);
                linkFound = true;
                break;
              }
            }
          }
        } catch (elemErr) {
          console.warn(`[scrapeTransactions] Element search strategy failed:`, elemErr.message);
        }
      }
      
      // Wait for history form to appear (URL won't change, only content changes)
      console.log(`[scrapeTransactions] Waiting for history form to appear...`);
      console.log(`[scrapeTransactions] Link clicked: ${linkFound}`);
      
      if (!linkFound) {
        throw new Error(`Failed to find or click "Histori Transaksi" link. No matching link was found on the page.`);
      }
      
      // Wait a bit for any JavaScript to execute
      await page.waitForTimeout(2000);
      
      // Try multiple strategies to detect if form appeared
      let formAppeared = false;
      const formSelectors = [
        'input[type="radio"][name="value(periode)"]',
        'input[name="value(periode)"]',
        'input[type="radio"][value="1"]',
        'input[type="submit"][value="Kirim"]',
        'select[name*="startDt"]',
        'select[name*="startMt"]',
        'select[name*="startYr"]',
      ];
      
      // Strategy 1: Wait for any form selector
      for (const selector of formSelectors) {
        try {
          console.log(`[scrapeTransactions] Trying to find form with selector: ${selector}`);
          await page.waitForSelector(selector, { timeout: 5000 });
          console.log(`[scrapeTransactions] ✅ Found form element with selector: ${selector}`);
          formAppeared = true;
          break;
        } catch (e) {
          console.log(`[scrapeTransactions] Selector ${selector} not found, trying next...`);
          continue;
        }
      }
      
      // Strategy 2: Wait for function that checks for form elements
      if (!formAppeared) {
        console.log(`[scrapeTransactions] Trying waitForFunction to detect form...`);
        try {
          await page.waitForFunction(
            () => {
              const periodeRadio = document.querySelector('input[type="radio"][name="value(periode)"]');
              const submitButton = document.querySelector('input[type="submit"][value="Kirim"]');
              const dateSelects = document.querySelectorAll('select[name*="startDt"], select[name*="startMt"], select[name*="startYr"]');
              return !!periodeRadio || !!submitButton || dateSelects.length > 0;
            },
            { timeout: 10000 }
          );
          console.log(`[scrapeTransactions] ✅ Form detected via waitForFunction`);
          formAppeared = true;
        } catch (e) {
          console.warn(`[scrapeTransactions] waitForFunction timeout:`, e.message);
        }
      }
      
      // Strategy 3: Check page content for history form text
      if (!formAppeared) {
        console.log(`[scrapeTransactions] Checking page content for history form indicators...`);
        const pageContent = await page.evaluate(() => {
          return {
            bodyText: document.body.textContent || '',
            hasHistoriText: document.body.textContent?.includes('HISTORI TRANSAKSI') || false,
            hasPeriodeText: document.body.textContent?.includes('PERIODE') || false,
            hasKirimButton: document.body.textContent?.includes('Kirim') || false,
            allInputs: Array.from(document.querySelectorAll('input')).map(inp => ({
              type: inp.type,
              name: inp.name,
              value: inp.value,
            })),
            allSelects: Array.from(document.querySelectorAll('select')).map(sel => ({
              name: sel.name,
              id: sel.id,
            })),
          };
        });
        
        console.log(`[scrapeTransactions] Page content check:`, {
          hasHistoriText: pageContent.hasHistoriText,
          hasPeriodeText: pageContent.hasPeriodeText,
          hasKirimButton: pageContent.hasKirimButton,
          inputCount: pageContent.allInputs.length,
          selectCount: pageContent.allSelects.length,
        });
        
        if (pageContent.hasHistoriText || pageContent.hasPeriodeText || pageContent.hasKirimButton) {
          console.log(`[scrapeTransactions] ✅ Form indicators found in page content`);
          formAppeared = true;
        }
      }
      
      if (!formAppeared) {
        console.error(`[scrapeTransactions] ⚠️ History form did not appear after clicking link`);
        
        // Take screenshot for debugging
        try {
          const screenshotDir = path.join(__dirname, '../../screenshots');
          if (!fs.existsSync(screenshotDir)) {
            fs.mkdirSync(screenshotDir, { recursive: true });
          }
          const errorScreenshot = path.join(screenshotDir, `history-form-not-appeared-${sessionId}-${Date.now()}.jpeg`);
          await page.screenshot({ path: errorScreenshot, type: 'jpeg', quality: 80, fullPage: true });
          console.error(`[scrapeTransactions] Error screenshot saved: ${errorScreenshot}`);
        } catch (screenshotErr) {
          console.error(`[scrapeTransactions] Failed to save screenshot:`, screenshotErr);
        }
        
        throw new Error(`History form did not appear after clicking "Histori Transaksi" link. The page content may not have changed.`);
      }
      
      // Wait a bit more for form to fully render
      await page.waitForTimeout(2000);
      
      // Verify we can see the history form elements
      const formCheck = await page.evaluate(() => {
        const periodeRadio = document.querySelector('input[type="radio"][name="value(periode)"]');
        const submitButton = document.querySelector('input[type="submit"][value="Kirim"]');
        const dateSelects = document.querySelectorAll('select[name*="startDt"], select[name*="startMt"], select[name*="startYr"]');
        return {
          hasPeriodeRadio: !!periodeRadio,
          hasSubmitButton: !!submitButton,
          dateSelectCount: dateSelects.length,
        };
      });
      console.log(`[scrapeTransactions] Final form check:`, formCheck);
      
      if (!formCheck.hasPeriodeRadio && formCheck.dateSelectCount === 0) {
        console.warn(`[scrapeTransactions] ⚠️ Form elements not fully loaded, but continuing anyway...`);
      }
    } catch (err) {
      console.error(`[scrapeTransactions] Error clicking "Histori Transaksi" link:`, err);
      // Take screenshot for debugging
      try {
        const screenshotDir = path.join(__dirname, '../../screenshots');
        if (!fs.existsSync(screenshotDir)) {
          fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const errorScreenshot = path.join(screenshotDir, `click-history-error-${sessionId}-${Date.now()}.jpeg`);
        await page.screenshot({ path: errorScreenshot, type: 'jpeg', quality: 80, fullPage: true });
        console.error(`[scrapeTransactions] Error screenshot saved: ${errorScreenshot}`);
      } catch (screenshotErr) {
        console.error(`[scrapeTransactions] Failed to save error screenshot:`, screenshotErr);
      }
      throw new Error(`Failed to click "Histori Transaksi" link: ${err.message}`);
    }
  }

  // Step 2: Click radio button for periode
  console.log(`[scrapeTransactions] Clicking periode radio button...`);
  try {
    const periodeRadioSelector = 'input[type="radio"][name="value(periode)"][value="1"]';
    await page.waitForSelector(periodeRadioSelector, { timeout: 10000 });
    await page.click(periodeRadioSelector);
    await page.waitForTimeout(1000);
    console.log(`[scrapeTransactions] Periode radio button clicked`);
  } catch (err) {
    console.warn(`[scrapeTransactions] Periode radio button not found or already selected:`, err);
  }

  // Step 3: Fill date selectors if dateFrom and dateTo are provided
  if (dateFrom && dateTo) {
    console.log(`[scrapeTransactions] Filling date range: ${dateFrom} to ${dateTo}`);
    
    try {
      // Parse dates
      const startDate = new Date(dateFrom);
      const endDate = new Date(dateTo);
      
      const startDay = String(startDate.getDate()).padStart(2, '0');
      const endDay = String(endDate.getDate()).padStart(2, '0');
      
      // Map month number to Indonesian month name
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      const startMonth = monthNames[startDate.getMonth()];
      const endMonth = monthNames[endDate.getMonth()];
      
      const startYear = String(startDate.getFullYear());
      const endYear = String(endDate.getFullYear());
      
      console.log(`[scrapeTransactions] Parsed dates - Start: ${startDay} ${startMonth} ${startYear}, End: ${endDay} ${endMonth} ${endYear}`);
      
      // Wait for page to be ready
      await page.waitForTimeout(1000);
      
      // Take screenshot before filling dates for debugging
      try {
        const screenshotDir = path.join(__dirname, '../../screenshots');
        if (!fs.existsSync(screenshotDir)) {
          fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const beforeDateScreenshot = path.join(screenshotDir, `before-date-fill-${sessionId}-${Date.now()}.jpeg`);
        await page.screenshot({ path: beforeDateScreenshot, type: 'jpeg', quality: 80, fullPage: true });
        console.log(`[scrapeTransactions] Screenshot saved before date fill: ${beforeDateScreenshot}`);
      } catch (screenshotErr) {
        console.warn(`[scrapeTransactions] Failed to save screenshot:`, screenshotErr);
      }
      
      // Find all select elements on the page for debugging
      const allSelects = await page.evaluate(() => {
        const selects = Array.from(document.querySelectorAll('select'));
        return selects.map((sel, idx) => ({
          index: idx,
          name: sel.name || '',
          id: sel.id || '',
          options: Array.from(sel.options).slice(0, 5).map(opt => opt.value || opt.text),
        }));
      });
      console.log(`[scrapeTransactions] Available select elements:`, JSON.stringify(allSelects, null, 2));
      
      // Multiple selector strategies for date fields
      const dateSelectors = {
        startDay: [
          'select[name="value(startDt)"]',
          'select#startDt',
          'select[name*="startDt" i]',
          'select[name*="start" i][name*="Dt" i]',
        ],
        startMonth: [
          'select[name="value(startMt)"]',
          'select#startMt',
          'select[name*="startMt" i]',
          'select[name*="start" i][name*="Mt" i]',
        ],
        startYear: [
          'select[name="value(startYr)"]',
          'select#startYr',
          'select[name*="startYr" i]',
          'select[name*="start" i][name*="Yr" i]',
        ],
        endDay: [
          'select[name="value(endDt)"]',
          'select#endDt',
          'select[name*="endDt" i]',
          'select[name*="end" i][name*="Dt" i]',
        ],
        endMonth: [
          'select[name="value(endMt)"]',
          'select#endMt',
          'select[name*="endMt" i]',
          'select[name*="end" i][name*="Mt" i]',
        ],
        endYear: [
          'select[name="value(endYr)"]',
          'select#endYr',
          'select[name*="endYr" i]',
          'select[name*="end" i][name*="Yr" i]',
        ],
      };
      
      // Helper function to find and select value
      const findAndSelect = async (selectors, value, fieldName) => {
        for (const selector of selectors) {
          try {
            console.log(`[scrapeTransactions] Trying selector for ${fieldName}: ${selector}`);
            await page.waitForSelector(selector, { timeout: 5000 });
            const element = await page.$(selector);
            if (element) {
              await page.select(selector, value);
              console.log(`[scrapeTransactions] ✅ ${fieldName} filled with value: ${value}`);
              return true;
            }
          } catch (err) {
            console.warn(`[scrapeTransactions] Selector ${selector} failed for ${fieldName}:`, err.message);
            continue;
          }
        }
        return false;
      };
      
      // Fill start date
      console.log(`[scrapeTransactions] Filling start date...`);
      const startDayFilled = await findAndSelect(dateSelectors.startDay, startDay, 'startDay');
      const startMonthFilled = await findAndSelect(dateSelectors.startMonth, startMonth, 'startMonth');
      const startYearFilled = await findAndSelect(dateSelectors.startYear, startYear, 'startYear');
      
      if (!startDayFilled || !startMonthFilled || !startYearFilled) {
        throw new Error(`Failed to fill start date fields. Day: ${startDayFilled}, Month: ${startMonthFilled}, Year: ${startYearFilled}`);
      }
      
      await page.waitForTimeout(500);
      
      // Fill end date
      console.log(`[scrapeTransactions] Filling end date...`);
      const endDayFilled = await findAndSelect(dateSelectors.endDay, endDay, 'endDay');
      const endMonthFilled = await findAndSelect(dateSelectors.endMonth, endMonth, 'endMonth');
      const endYearFilled = await findAndSelect(dateSelectors.endYear, endYear, 'endYear');
      
      if (!endDayFilled || !endMonthFilled || !endYearFilled) {
        throw new Error(`Failed to fill end date fields. Day: ${endDayFilled}, Month: ${endMonthFilled}, Year: ${endYearFilled}`);
      }
      
      console.log(`[scrapeTransactions] ✅ All date fields filled successfully`);
      await page.waitForTimeout(1000);
    } catch (err) {
      console.error(`[scrapeTransactions] Error filling dates:`, err);
      // Take screenshot for debugging
      try {
        const screenshotDir = path.join(__dirname, '../../screenshots');
        if (!fs.existsSync(screenshotDir)) {
          fs.mkdirSync(screenshotDir, { recursive: true });
        }
        const errorScreenshot = path.join(screenshotDir, `date-fill-error-${sessionId}-${Date.now()}.jpeg`);
        await page.screenshot({ path: errorScreenshot, type: 'jpeg', quality: 80, fullPage: true });
        console.error(`[scrapeTransactions] Error screenshot saved: ${errorScreenshot}`);
      } catch (screenshotErr) {
        console.error(`[scrapeTransactions] Failed to save error screenshot:`, screenshotErr);
      }
      throw new Error(`Failed to fill date range: ${err.message}`);
    }
  }

  // Step 4: Click submit button
  console.log(`[scrapeTransactions] Clicking submit button...`);
  try {
    const submitButtonSelector = 'input[type="submit"][name="value(submit)"][value="Kirim"]';
    await page.waitForSelector(submitButtonSelector, { timeout: 15000 });
    console.log(`[scrapeTransactions] Submit button found`);
    
    // Scroll button into view
    await page.evaluate((selector) => {
      const btn = document.querySelector(selector);
      if (btn) btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, submitButtonSelector);
    await page.waitForTimeout(500);
    
    // Click submit button
    await page.click(submitButtonSelector);
    console.log(`[scrapeTransactions] Submit button clicked`);
    
    // Wait for navigation/table to load with multiple strategies
    console.log(`[scrapeTransactions] Waiting for page to load after submit...`);
    try {
      // Strategy 1: Wait for URL change or table to appear
      await Promise.race([
        page.waitForFunction(
          () => {
            // Check if URL changed or table appeared
            const urlChanged = !window.location.href.includes('history.do?value(actions)=history');
            const tableExists = document.querySelector('table') !== null;
            return urlChanged || tableExists;
          },
          { timeout: 20000 }
        ),
        page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 20000 }),
        page.waitForSelector('table', { timeout: 20000 }),
        page.waitForTimeout(20000) // Fallback timeout
      ]);
    } catch (waitErr) {
      console.warn(`[scrapeTransactions] Wait timeout after submit, continuing...`, waitErr.message);
    }
    
    await page.waitForTimeout(2000); // Wait for table to render
    currentUrl = page.url();
    console.log(`[scrapeTransactions] Page loaded after submit, URL: ${currentUrl}`);
  } catch (err) {
    console.error(`[scrapeTransactions] Error clicking submit:`, err);
    // Take screenshot for debugging
    try {
      const screenshotDir = path.join(__dirname, '../../screenshots');
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }
      const errorScreenshot = path.join(screenshotDir, `submit-error-${sessionId}-${Date.now()}.jpeg`);
      await page.screenshot({ path: errorScreenshot, type: 'jpeg', quality: 80, fullPage: true });
      console.error(`[scrapeTransactions] Error screenshot saved: ${errorScreenshot}`);
    } catch (screenshotErr) {
      console.error(`[scrapeTransactions] Failed to save error screenshot:`, screenshotErr);
    }
    throw new Error(`Failed to submit form: ${err.message}`);
  }

  // Try to find transaction table with multiple strategies
  let rows = [];
  let tableFound = false;

  // Strategy 1: Use configured selector
  if (selectors.transactionTable) {
    try {
      console.log(`[scrapeTransactions] Trying configured selector: ${selectors.transactionTable}`);
      await page.waitForSelector(selectors.transactionTable, { timeout: 10000 });
      tableFound = true;
      console.log(`[scrapeTransactions] Table found with configured selector`);
    } catch (e) {
      console.warn(`[scrapeTransactions] Configured selector not found: ${e.message}`);
    }
  }

  // Strategy 2: Try common table selectors
  if (!tableFound) {
    const commonTableSelectors = [
      'table',
      'table[id*="trans" i]',
      'table[class*="trans" i]',
      'table[id*="mutasi" i]',
      'table[class*="mutasi" i]',
      'table[id*="history" i]',
      'table[class*="history" i]',
      '.transaction-table',
      '#transaction-table',
      '.mutasi-table',
      '#mutasi-table',
    ];

    for (const selector of commonTableSelectors) {
      try {
        console.log(`[scrapeTransactions] Trying common selector: ${selector}`);
        await page.waitForSelector(selector, { timeout: 3000 });
        selectors.transactionTable = selector;
        tableFound = true;
        console.log(`[scrapeTransactions] Table found with selector: ${selector}`);
        break;
      } catch (e) {
        // Continue to next selector
      }
    }
  }

  // Strategy 3: Find all tables on page and log them
  if (!tableFound) {
    console.log(`[scrapeTransactions] No table found, listing all tables on page...`);
    const allTables = await page.evaluate(() => {
      const tables = Array.from(document.querySelectorAll('table'));
      return tables.map((table, index) => ({
        index,
        id: table.id || '',
        className: table.className || '',
        rowCount: table.querySelectorAll('tr').length,
        hasData: table.querySelectorAll('td').length > 0,
      }));
    });
    console.log(`[scrapeTransactions] Available tables:`, JSON.stringify(allTables, null, 2));
    
    // Try to use first table with data
    if (allTables.length > 0) {
      const tableWithData = allTables.find(t => t.hasData && t.rowCount > 0);
      if (tableWithData) {
        console.log(`[scrapeTransactions] Using table at index ${tableWithData.index}`);
        selectors.transactionTable = 'table';
        tableFound = true;
      }
    }
  }

  if (!tableFound) {
    // Take screenshot for debugging
    try {
      const screenshotDir = path.join(__dirname, '../../screenshots');
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }
      const screenshotPath = path.join(screenshotDir, `scrape-error-${sessionId}-${Date.now()}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.error(`[scrapeTransactions] Screenshot saved to: ${screenshotPath}`);
    } catch (screenshotErr) {
      console.error(`[scrapeTransactions] Failed to save screenshot:`, screenshotErr);
    }
    
    throw new Error(`Transaction table not found on page. Current URL: ${currentUrl}, Page title: ${pageTitle}`);
  }

  // Scrape table rows
  try {
    console.log(`[scrapeTransactions] Scraping table with selector: ${selectors.transactionTable}`);
    
    // First, get all rows for inspection
    const allRows = await page.$$eval(
      `${selectors.transactionTable} tr`,
      (trs) =>
        trs.map((tr, idx) => {
          const cells = Array.from(tr.querySelectorAll("td, th")).map((td) =>
            td.textContent.trim()
          );
          const hasTh = tr.querySelectorAll("th").length > 0;
          const hasTd = tr.querySelectorAll("td").length > 0;
          const allText = cells.join(" ").toLowerCase();
          
          return {
            index: idx,
            cells: cells,
            cellCount: cells.length,
            hasTh: hasTh,
            hasTd: hasTd,
            isEmpty: cells.every(c => !c || c.length === 0),
            isHeader: hasTh || allText.includes("tanggal") || allText.includes("keterangan") || 
                     allText.includes("debit") || allText.includes("kredit") || 
                     allText.includes("saldo") || allText.includes("no"),
            hasDate: cells.some(c => /^\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/.test(c)),
            hasAmount: cells.some(c => /[\d.,]+/.test(c) && (c.includes(".") || c.includes(",") || /^\d+$/.test(c))),
          };
        })
    );
    
    console.log(`[scrapeTransactions] Found ${allRows.length} total rows in table`);
    console.log(`[scrapeTransactions] Row breakdown:`, {
      headers: allRows.filter(r => r.isHeader).length,
      empty: allRows.filter(r => r.isEmpty).length,
      withData: allRows.filter(r => !r.isEmpty && !r.isHeader).length,
    });
    
    // Filter to get only valid transaction rows
    // Valid transaction row should:
    // 1. Not be a header (no th tags, doesn't contain header keywords)
    // 2. Not be empty
    // 3. Have at least 3 cells (typical transaction has: date, description, amount)
    // 4. Have meaningful content (not just separators or formatting)
    rows = allRows
      .filter(row => {
        // Skip headers
        if (row.isHeader) {
          console.log(`[scrapeTransactions] Skipping header row ${row.index}: ${row.cells.slice(0, 3).join(" | ")}`);
          return false;
        }
        
        // Skip empty rows
        if (row.isEmpty) {
          console.log(`[scrapeTransactions] Skipping empty row ${row.index}`);
          return false;
        }
        
        // Skip rows with less than 3 cells (typical transaction needs date, description, amount)
        if (row.cellCount < 3) {
          console.log(`[scrapeTransactions] Skipping row ${row.index} with only ${row.cellCount} cell(s) (need at least 3)`);
          return false;
        }
        
        // Skip rows that are likely separators or formatting
        // Check if all non-empty cells are very short (likely separators like "---" or "|")
        const nonEmptyCells = row.cells.filter(c => c.length > 0);
        const allShortCells = nonEmptyCells.every(c => c.length <= 3);
        if (allShortCells && row.cellCount > 3) {
          console.log(`[scrapeTransactions] Skipping separator row ${row.index} (all cells are very short)`);
          return false;
        }
        
        // Skip rows where all cells are the same (likely separator)
        const uniqueCells = new Set(nonEmptyCells);
        if (uniqueCells.size <= 1 && row.cellCount > 2) {
          console.log(`[scrapeTransactions] Skipping separator row ${row.index} (all cells are identical)`);
          return false;
        }
        
        // Skip rows that look like pagination or navigation (contain "Halaman", "Page", "Next", "Prev", etc.)
        const allText = row.cells.join(" ").toLowerCase();
        const paginationKeywords = ["halaman", "page", "next", "prev", "previous", "first", "last", "of"];
        if (paginationKeywords.some(keyword => allText.includes(keyword))) {
          console.log(`[scrapeTransactions] Skipping pagination row ${row.index}`);
          return false;
        }
        
        // Skip rows that are likely summary/total rows (contain "Total", "Jumlah", "Saldo", etc. but not as header)
        const summaryKeywords = ["total", "jumlah", "saldo akhir", "balance", "subtotal"];
        const hasSummaryKeyword = summaryKeywords.some(keyword => allText.includes(keyword));
        // Only skip if it's likely a summary row (has keyword AND has amount-like cells)
        if (hasSummaryKeyword && row.hasAmount && row.cellCount <= 4) {
          console.log(`[scrapeTransactions] Skipping summary/total row ${row.index}`);
          return false;
        }
        
        // This looks like a valid transaction row
        console.log(`[scrapeTransactions] ✅ Valid transaction row ${row.index}: ${row.cells.slice(0, 4).join(" | ")}`);
        return true;
      })
      .map(row => row.cells); // Extract just the cells
    
    console.log(`[scrapeTransactions] Filtered to ${rows.length} valid transaction rows (from ${allRows.length} total rows)`);
    
    // Log first few rows for debugging
    if (rows.length > 0) {
      console.log(`[scrapeTransactions] First 3 transaction rows:`, rows.slice(0, 3).map(r => r.slice(0, 5)));
    } else {
      console.warn(`[scrapeTransactions] ⚠️ No valid transaction rows found! All rows were filtered out.`);
      console.log(`[scrapeTransactions] Sample of filtered rows:`, allRows.slice(0, 5).map(r => ({
        index: r.index,
        cells: r.cells.slice(0, 3),
        isHeader: r.isHeader,
        isEmpty: r.isEmpty,
      })));
    }
  } catch (err) {
    console.error(`[scrapeTransactions] Error scraping table:`, err);
    throw new Error(`Failed to scrape table: ${err.message}`);
  }

  // Persist raw data
  await prisma.scrapingSession.update({
    where: { id: sessionId },
    data: {
      scrapedData: {
        dateFrom,
        dateTo,
        rows,
      },
    },
  });

  const validRowCount = rows.length;
  
  await prisma.sessionStep.create({
    data: {
      scrapingSessionId: sessionId,
      stepName: "scrape_data",
      stepOrder: 4,
      status: validRowCount > 0 ? "COMPLETED" : "COMPLETED", // Still completed even if no data
      inputData: { dateFrom, dateTo },
      outputData: { 
        rowCount: validRowCount,
        hasData: validRowCount > 0,
        message: validRowCount > 0 
          ? `Found ${validRowCount} transaction(s)` 
          : "No transaction data found in the specified date range"
      },
    },
  });

  const updated = await prisma.scrapingSession.update({
    where: { id: sessionId },
    data: {
      status: "COMPLETED", // Scraping completed successfully
      currentStep: "scrape_data",
      completedAt: new Date(), // Set completion timestamp
    },
  });

  if (validRowCount === 0) {
    console.warn(`[scrapeTransactions] ⚠️ Scraping completed but no valid transaction data found`);
    console.warn(`[scrapeTransactions] This could mean:`);
    console.warn(`[scrapeTransactions] - No transactions in the specified date range`);
    console.warn(`[scrapeTransactions] - Table only contains headers/formatting rows`);
    console.warn(`[scrapeTransactions] - Date range is invalid or too narrow`);
  } else {
    console.log(`[scrapeTransactions] ✅ Scraping completed successfully, ${validRowCount} valid transaction row(s) found`);
  }
  
  return { session: updated, rows };
}

async function closeBrowserForSession(sessionId) {
  const storeEntry = browserStore.get(sessionId);
  if (!storeEntry) return;

  // Stop screenshot streaming
  try {
    const { stopScreenshotStream } = require("./browser-stream.service");
    stopScreenshotStream(sessionId);
  } catch (e) {
    // ignore if stream service not available
  }

  try {
    await storeEntry.browser.close();
  } catch (e) {
    // ignore
  } finally {
    browserStore.delete(sessionId);
  }
}

module.exports = {
  launchBrowserForSession,
  loginToBank,
  scrapeTransactions,
  closeBrowserForSession,
  browserStore, // Export for browser-stream service
};


