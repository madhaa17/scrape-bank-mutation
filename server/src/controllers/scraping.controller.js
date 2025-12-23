const prisma = require("../config/database");
const { successResponse, errorResponse } = require("../utils/response");
const { encrypt } = require("../utils/encryption");
const scrapingService = require("../services/scraping.service");
const { startScreenshotStream, stopScreenshotStream } = require("../services/browser-stream.service");

exports.createSession = async (req, res) => {
  try {
    const { bankId } = req.body;

    const session = await prisma.scrapingSession.create({
      data: {
        userId: req.user.id,
        bankId,
        status: "BANK_SELECTED",
        currentStep: "choose_bank",
      },
      include: { bank: true },
    });

    await prisma.sessionStep.create({
      data: {
        scrapingSessionId: session.id,
        stepName: "choose_bank",
        stepOrder: 1,
        status: "COMPLETED",
        outputData: { bankId },
      },
    });

    return successResponse(res, session, "Session created", 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.getSession = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const session = await prisma.scrapingSession.findFirst({
      where: { id: sessionId, userId: req.user.id },
      include: {
        bank: true,
        steps: { orderBy: { stepOrder: "asc" } },
        transactions: true,
        balances: true,
      },
    });

    if (!session) {
      return errorResponse(res, "Session not found", 404);
    }

    return successResponse(res, session);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.launchBrowser = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const io = req.app.locals.io;

    const session = await scrapingService.launchBrowserForSession(sessionId);

    // Start screenshot streaming
    if (io) {
      startScreenshotStream(sessionId, io, 500); // 500ms interval
    }

    return successResponse(res, { session }, "Browser launched");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.loginBank = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { username, pin } = req.body;

    console.log(`[loginBank] Session ID: ${sessionId}`);
    console.log(`[loginBank] Username provided: ${username ? 'Yes' : 'No'}`);
    console.log(`[loginBank] PIN provided: ${pin ? 'Yes' : 'No'}`);

    if (!username || !pin) {
      return errorResponse(res, "Username and PIN are required", 400);
    }

    // Persist encrypted credentials first
    try {
      await prisma.scrapingSession.update({
        where: { id: sessionId },
        data: {
          status: "LOGIN_PENDING",
          currentStep: "login_bank",
          encryptedUsername: encrypt(username),
          encryptedPin: encrypt(pin),
        },
      });
      console.log(`[loginBank] Credentials saved for session ${sessionId}`);
    } catch (dbError) {
      console.error(`[loginBank] Database error:`, dbError);
      return errorResponse(res, `Database error: ${dbError.message}`, 500);
    }

    const session = await scrapingService.loginToBank(sessionId);
    console.log(`[loginBank] Login successful for session ${sessionId}`);
    console.log(`[loginBank] Sending response...`);

    const response = successResponse(res, { session }, "Login successful");
    console.log(`[loginBank] Response sent`);
    return response;
  } catch (error) {
    console.error(`[loginBank] Error:`, error);
    console.error(`[loginBank] Stack:`, error.stack);
    return errorResponse(res, error.message || "Internal server error", 500);
  }
};

exports.scrapeData = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { dateFrom, dateTo } = req.body;

    // Update basic config
    await prisma.scrapingSession.update({
      where: { id: sessionId },
      data: {
        scrapingConfig: { dateFrom, dateTo },
      },
    });

    const { session, rows } = await scrapingService.scrapeTransactions(
      sessionId,
      { dateFrom, dateTo }
    );

    const validRowCount = rows.length;
    const message = validRowCount > 0 
      ? `Scraping completed. Found ${validRowCount} transaction(s).`
      : "Scraping completed but no transaction data found. The table may contain only headers or the date range has no transactions.";

    return successResponse(
      res,
      { session, rowCount: validRowCount },
      message
    );
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

exports.performMutation = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { type, toAccount, amount, description } = req.body;

    const mutation = await prisma.bankMutation.create({
      data: {
        scrapingSessionId: sessionId,
        type,
        toAccount,
        amount,
        description,
        status: "PENDING",
      },
    });

    await prisma.scrapingSession.update({
      where: { id: sessionId },
      data: { status: "MUTATION_PENDING" },
    });

    return successResponse(res, mutation, "Mutation created", 201);
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};
