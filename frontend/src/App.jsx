import { useEffect, useState, useRef } from "react";
import "./App.css";
import { authService } from "./services/auth.service";
import { bankService } from "./services/bank.service";
import { userService } from "./services/user.service";
import {
  setAuth,
  clearAuth,
  getUser,
  isAuthenticated,
  isAdmin as checkIsAdmin,
} from "./utils/auth";
import "./utils/debug"; // Load debug utilities
import { io } from "socket.io-client";

import { scrapingService } from "./services/scraping.service";
import { downloadCSV, downloadJSON, downloadExcel } from "./utils/download";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3002";
// Socket.IO uses same origin as API, but without /api path
const getSocketUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return new URL(import.meta.env.VITE_API_URL).origin;
  }
  if (
    typeof window !== "undefined" &&
    window.location.origin.includes(":5173")
  ) {
    return window.location.origin.replace(":5173", ":3002");
  }
  return "http://localhost:3002";
};
const SOCKET_URL = getSocketUrl();

console.log(`[Frontend] API_URL: ${API_URL}`);
console.log(`[Frontend] SOCKET_URL: ${SOCKET_URL}`);

function ScrapingPanel({
  selectedBankId,
  session,
  setSession,
  scrapeInfo,
  setScrapeInfo,
  error,
  setError,
  loading,
  setLoading,
  onBrowserScreenshotChange,
  onCurrentStepChange,
  onLogAdd,
  logs,
  setLogs,
}) {
  // Helper function to add log
  const addLog = (message, type = "info") => {
    const time = new Date().toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const log = { time, message, type };
    onLogAdd?.(log);
    setLogs?.((prev) => [...prev, log]);
  };
  const [username, setUsername] = useState("");
  const [pin, setPin] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [dateRangeError, setDateRangeError] = useState("");
  const [currentStep, setCurrentStep] = useState("idle"); // idle, preparing, ready, scraping, done
  const socketRef = useRef(null);

  // Reset state when bank changes and set default date range (31 days ago to today)
  useEffect(() => {
    if (selectedBankId) {
      setSession(null);
      setScrapeInfo(null);
      setError("");
      setDateRangeError("");
      setCurrentStep("idle");
      onCurrentStepChange?.("idle");
      setUsername("");
      setPin("");

      // Set default date range (31 days ago to today)
      const today = new Date();
      const thirtyOneDaysAgo = new Date();
      thirtyOneDaysAgo.setDate(today.getDate() - 31);

      const todayStr = today.toISOString().split("T")[0];
      const thirtyOneDaysAgoStr = thirtyOneDaysAgo.toISOString().split("T")[0];

      setDateFrom(thirtyOneDaysAgoStr);
      setDateTo(todayStr);

      onBrowserScreenshotChange?.(null);

      // Clear logs
      setLogs?.([]);

      // Disconnect socket if exists
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    }
  }, [selectedBankId]);

  // Setup Socket.IO connection when session is created
  useEffect(() => {
    if (session?.id && currentStep !== "idle") {
      console.log(
        `[Frontend] Setting up Socket.IO for session: ${session.id}, step: ${currentStep}`
      );

      // Connect to Socket.IO server
      if (!socketRef.current) {
        console.log(`[Frontend] Connecting to Socket.IO server: ${SOCKET_URL}`);
        socketRef.current = io(SOCKET_URL, {
          transports: ["websocket", "polling"], // Add polling as fallback
          reconnection: true,
          reconnectionDelay: 1000,
          reconnectionAttempts: 5,
        });

        socketRef.current.on("connect", () => {
          console.log(
            `[Frontend] Socket.IO connected! Socket ID: ${socketRef.current.id}`
          );
          // Subscribe to session immediately after connect
          if (session?.id) {
            console.log(`[Frontend] Subscribing to session: ${session.id}`);
            socketRef.current.emit("subscribe-session", session.id);
          }
        });

        socketRef.current.on("subscribed", (data) => {
          console.log(
            `[Frontend] Successfully subscribed to session: ${data.sessionId}`
          );
        });

        socketRef.current.on("connect_error", (error) => {
          console.error(`[Frontend] Socket.IO connection error:`, error);
        });

        socketRef.current.on("browser-screenshot", (data) => {
          console.log(
            `[Frontend] Received screenshot for session: ${data.sessionId}, timestamp: ${data.timestamp}`
          );
          if (data.sessionId === session.id) {
            console.log(
              `[Frontend] Setting browser screenshot (length: ${
                data.screenshot?.length || 0
              })`
            );
            onBrowserScreenshotChange?.(data.screenshot);
          } else {
            console.warn(
              `[Frontend] Screenshot session ID mismatch. Expected: ${session.id}, Got: ${data.sessionId}`
            );
          }
        });

        socketRef.current.on("disconnect", (reason) => {
          console.log(`[Frontend] Socket.IO disconnected. Reason: ${reason}`);
        });

        socketRef.current.on("error", (error) => {
          console.error(`[Frontend] Socket.IO error:`, error);
        });
      } else {
        // Re-subscribe if socket already exists
        console.log(
          `[Frontend] Socket already exists, re-subscribing to session: ${session.id}`
        );
        socketRef.current.emit("subscribe-session", session.id);
      }
    } else {
      console.log(
        `[Frontend] Not setting up Socket.IO - session: ${session?.id}, step: ${currentStep}`
      );
    }

    // Cleanup on unmount
    return () => {
      if (socketRef.current && session?.id) {
        console.log(`[Frontend] Unsubscribing from session: ${session.id}`);
        socketRef.current.emit("unsubscribe-session", session.id);
      }
    };
  }, [session?.id, currentStep]);

  // Validate date range (max 31 days)
  const validateDateRange = (from, to) => {
    if (!from || !to) {
      setDateRangeError("");
      return true; // Optional fields, no validation needed if empty
    }

    const fromDate = new Date(from);
    const toDate = new Date(to);

    if (fromDate > toDate) {
      setDateRangeError("Date From tidak boleh lebih besar dari Date To");
      return false;
    }

    const diffTime = Math.abs(toDate - fromDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays > 31) {
      setDateRangeError(
        "Histori transaksi maksimal 31 hari yang lalu. Range tanggal tidak boleh lebih dari 31 hari."
      );
      return false;
    }

    setDateRangeError("");
    return true;
  };

  const handleDateFromChange = (e) => {
    const value = e.target.value;
    setDateFrom(value);
    if (value && dateTo) {
      validateDateRange(value, dateTo);
    } else {
      setDateRangeError("");
    }
  };

  const handleDateToChange = (e) => {
    const value = e.target.value;
    setDateTo(value);
    if (dateFrom && value) {
      validateDateRange(dateFrom, value);
    } else {
      setDateRangeError("");
    }
  };

  const handleLoginAndScrape = async () => {
    if (!selectedBankId) {
      setError("Please select a bank first");
      return;
    }
    if (!username || !pin) {
      setError("Username and PIN are required");
      return;
    }

    // Validate date range if both dates are provided
    if (dateFrom && dateTo) {
      if (!validateDateRange(dateFrom, dateTo)) {
        setError(dateRangeError);
        return;
      }
    }

    setLoading(true);
    setError("");
    setDateRangeError("");
    setCurrentStep("preparing");
    onCurrentStepChange?.("preparing");
    addLog("Memulai proses scraping...", "info");

    try {
      // Step 1: Create session
      addLog("Membuat session scraping...", "info");
      const sessionRes = await scrapingService.createSession(selectedBankId);
      if (!sessionRes.success) {
        throw new Error(sessionRes.message || "Failed to create session");
      }
      const newSession = sessionRes.data;
      setSession(newSession);
      addLog(`Session berhasil dibuat: ${newSession.id}`, "success");

      // Step 2: Launch browser
      setCurrentStep("preparing");
      onCurrentStepChange?.("preparing");
      addLog("Membuka browser...", "info");
      const launchRes = await scrapingService.launchBrowser(newSession.id);
      if (!launchRes.success) {
        throw new Error(launchRes.message || "Failed to launch browser");
      }
      setSession(launchRes.data.session || launchRes.data);
      addLog("Browser berhasil dibuka", "success");

      // Step 3: Login to bank
      setCurrentStep("scraping");
      onCurrentStepChange?.("scraping");
      addLog("Melakukan login ke bank...", "info");
      const loginRes = await scrapingService.loginBank(
        newSession.id,
        username,
        pin
      );
      if (!loginRes.success) {
        throw new Error(loginRes.message || "Failed to login to bank");
      }
      setSession(loginRes.data.session || loginRes.data);
      addLog("Login berhasil", "success");

      // Step 4: Scrape data
      addLog("Memulai scraping data transaksi...", "info");
      if (dateFrom && dateTo) {
        addLog(`Range tanggal: ${dateFrom} hingga ${dateTo}`, "info");
      }
      const scrapeRes = await scrapingService.scrapeData(
        newSession.id,
        dateFrom || undefined,
        dateTo || undefined
      );
      if (!scrapeRes.success) {
        throw new Error(scrapeRes.message || "Failed to scrape data");
      }

      // Get full session with scrapedData
      const fullSessionRes = await scrapingService.getSession(newSession.id);
      if (fullSessionRes.success && fullSessionRes.data) {
        setSession(fullSessionRes.data);
      } else {
        setSession(scrapeRes.data.session || scrapeRes.data);
      }

      setScrapeInfo(scrapeRes.data);
      const rowCount = scrapeRes.data?.rowCount || 0;
      addLog(`Scraping selesai. Data ditemukan: ${rowCount} baris`, "success");
      setCurrentStep("done");
      onCurrentStepChange?.("done");
    } catch (err) {
      const errorMsg = err.message || "Failed to complete scraping";
      setError(errorMsg);
      addLog(`Error: ${errorMsg}`, "error");
      setCurrentStep("idle");
      onCurrentStepChange?.("idle");
    } finally {
      setLoading(false);
    }
  };

  const getStepLabel = () => {
    switch (currentStep) {
      case "idle":
        return "Enter your credentials and click Start Scraping";
      case "preparing":
        return "Opening browser window... (You should see a browser window appear)";
      case "scraping":
        return "Logging in and scraping... (Watch the browser window for progress)";
      case "done":
        return "Scraping completed!";
      default:
        return "";
    }
  };

  const canStart =
    currentStep === "idle" &&
    selectedBankId &&
    username &&
    pin &&
    !loading &&
    !dateRangeError;
  const isDone = currentStep === "done";

  return (
    <div className="scraping-panel">
      {/* Progress Indicator */}
      <div className="progress-indicator">
        <div
          className={`progress-step ${
            currentStep === "preparing" ||
            currentStep === "scraping" ||
            currentStep === "done"
              ? "active"
              : ""
          }`}
        >
          <span className="step-number">1</span>
          <span className="step-label">Setup & Login</span>
        </div>
        <div
          className={`progress-step ${
            currentStep === "scraping" || currentStep === "done" ? "active" : ""
          }`}
        >
          <span className="step-number">2</span>
          <span className="step-label">Scraping</span>
        </div>
        <div
          className={`progress-step ${currentStep === "done" ? "active" : ""}`}
        >
          <span className="step-number">3</span>
          <span className="step-label">Complete</span>
        </div>
      </div>

      <p className="step-status">{getStepLabel()}</p>

      {/* Login Form - Always show when idle */}
      {currentStep === "idle" && (
        <div className="login-form">
          <div className="form">
            <label>
              Username
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your bank username"
                disabled={loading || !selectedBankId}
              />
            </label>
            <label>
              PIN
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter your bank PIN"
                disabled={loading || !selectedBankId}
              />
            </label>
            <div className="form-row">
              <label style={{ flex: 1 }}>
                Date From (Optional)
                <input
                  type="date"
                  value={dateFrom}
                  onChange={handleDateFromChange}
                  max={dateTo || new Date().toISOString().split("T")[0]}
                  disabled={loading || !selectedBankId}
                />
              </label>
              <label style={{ flex: 1 }}>
                Date To (Optional)
                <input
                  type="date"
                  value={dateTo}
                  onChange={handleDateToChange}
                  max={new Date().toISOString().split("T")[0]}
                  min={dateFrom || undefined}
                  disabled={loading || !selectedBankId}
                />
              </label>
            </div>
            {dateRangeError && (
              <div className="error-box" style={{ marginTop: "0.5rem" }}>
                <strong>⚠️ Peringatan:</strong> {dateRangeError}
              </div>
            )}
            {dateFrom && dateTo && !dateRangeError && (
              <p
                className="muted"
                style={{ fontSize: "0.75rem", marginTop: "0.25rem" }}
              >
                Range:{" "}
                {Math.ceil(
                  (new Date(dateTo) - new Date(dateFrom)) /
                    (1000 * 60 * 60 * 24)
                )}{" "}
                hari
              </p>
            )}
            <button
              onClick={handleLoginAndScrape}
              disabled={!canStart}
              className="primary-button"
            >
              {loading ? "Processing..." : "Start Scraping"}
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {isDone && scrapeInfo && (
        <div className="result-box">
          <h3>✓ Scraping Completed</h3>
          <p className="muted">
            Rows scraped: <strong>{scrapeInfo.rowCount ?? "N/A"}</strong>
          </p>
          {session?.status && (
            <p className="muted">
              Status:{" "}
              <strong
                style={{
                  color:
                    session.status === "COMPLETED"
                      ? "#22c55e"
                      : session.status === "FAILED"
                      ? "#ef4444"
                      : "#666",
                }}
              >
                {session.status === "COMPLETED"
                  ? "✓ Success"
                  : session.status === "FAILED"
                  ? "✗ Failed"
                  : session.status}
              </strong>
            </p>
          )}
          {scrapeInfo.rowCount > 0 && session?.scrapedData?.rows && (
            <div className="download-buttons">
              <p
                className="muted"
                style={{ marginTop: "1rem", marginBottom: "0.5rem" }}
              >
                Download Data:
              </p>
              <div className="download-button-group">
                <button
                  className="download-button download-excel"
                  onClick={() => {
                    const rows = session.scrapedData.rows || [];
                    const filename = `transactions_${
                      new Date().toISOString().split("T")[0]
                    }.xlsx`;
                    downloadExcel(rows, filename);
                  }}
                  title="Download as Excel"
                >
                  📊 Excel
                </button>
                <button
                  className="download-button download-csv"
                  onClick={() => {
                    const rows = session.scrapedData.rows || [];
                    const filename = `transactions_${
                      new Date().toISOString().split("T")[0]
                    }.csv`;
                    downloadCSV(rows, filename);
                  }}
                  title="Download as CSV"
                >
                  📄 CSV
                </button>
                <button
                  className="download-button download-json"
                  onClick={() => {
                    const rows = session.scrapedData.rows || [];
                    const filename = `transactions_${
                      new Date().toISOString().split("T")[0]
                    }.json`;
                    downloadJSON(rows, filename);
                  }}
                  title="Download as JSON"
                >
                  📋 JSON
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="error-box">
          <strong>Error:</strong> {error}
        </div>
      )}
    </div>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [banks, setBanks] = useState([]);
  const [selectedBankId, setSelectedBankId] = useState("");
  const [session, setSession] = useState(null);
  const [scrapeInfo, setScrapeInfo] = useState(null);
  const [adminUsers, setAdminUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [browserScreenshot, setBrowserScreenshot] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentStep, setCurrentStep] = useState("idle");
  const [logs, setLogs] = useState([]);
  const logListRef = useRef(null);

  useEffect(() => {
    // Check if user is already logged in
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
      // Auto-load banks when user is logged in
      fetchClientBanks();
    }
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await authService.login(email, password);

      if (response.success && response.data) {
        const { token, refreshToken, user: userData } = response.data;

        // Save auth data using utility function
        setAuth(token, refreshToken, userData);
        setUser(userData);

        // Auto-load banks after successful login
        fetchClientBanks();
      } else {
        throw new Error(response.message || "Login failed");
      }
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function fetchClientBanks() {
    if (loading) return; // Prevent double-click

    setLoading(true);
    setError("");

    // Check if user is authenticated
    if (!isAuthenticated()) {
      setError("Please login first");
      setLoading(false);
      return;
    }

    try {
      console.log("🔄 Fetching banks...");
      console.log(
        "Token:",
        localStorage.getItem("token") ? "Present" : "Missing"
      );

      const response = await bankService.getActiveBanks();
      console.log("✅ Banks response:", response);

      if (response && response.success !== false) {
        // Handle both { success: true, data: [...] } and direct array
        const banksData = response.data || response;
        if (Array.isArray(banksData)) {
          setBanks(banksData);
          setError(""); // Clear any previous errors
          console.log(`✅ Loaded ${banksData.length} banks`);
        } else {
          throw new Error("Invalid response format: data is not an array");
        }
      } else {
        const errorMsg = response?.message || "Failed to load banks";
        console.error("❌ Error loading banks:", errorMsg);
        setError(errorMsg);
      }
    } catch (err) {
      console.error("❌ Exception loading banks:", err);
      const errorMsg =
        err?.message ||
        err?.response?.data?.message ||
        err?.response?.message ||
        "Failed to load banks. Check console for details.";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  }

  async function fetchAdminUsers() {
    setLoading(true);
    setError("");
    try {
      const response = await userService.getAllUsers();

      if (response.success) {
        setAdminUsers(response.data?.users || response.data || []);
      } else {
        throw new Error(response.message || "Failed to load users");
      }
    } catch (err) {
      setError(err.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await authService.logout();
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      clearAuth();
      setUser(null);
      setBanks([]);
      setAdminUsers([]);
    }
  }

  // Auto-scroll log list to bottom when new log is added
  useEffect(() => {
    if (logListRef.current) {
      logListRef.current.scrollTop = logListRef.current.scrollHeight;
    }
  }, [logs]);

  const isLoggedIn = isAuthenticated() && user;
  const isAdmin = checkIsAdmin();

  return (
    <div className="app">
      {!isLoggedIn ? (
        <section className="card auth-card">
          <h2>Login</h2>
          <form onSubmit={handleLogin} className="form">
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>
            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
            {error && <p className="error-text">{error}</p>}
          </form>
        </section>
      ) : (
        <>
          {/* Header with Logout */}
          <header className="app-header">
            <h1>Auto Mutation</h1>
            <div className="header-right">
              <span className="user-email">{user?.email}</span>
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </div>
          </header>
          <div className="main-layout">
            {/* Left Sidebar */}
            <aside className="sidebar">
              {/* Pilih Bank Section */}
              <section className="sidebar-section">
                <h2 className="sidebar-heading">Select Bank</h2>
                {loading && banks.length === 0 && (
                  <p className="sidebar-text">Loading banks...</p>
                )}
                <div className="bank-radio-group">
                  {banks.map((b) => (
                    <label key={b.id} className="bank-radio-item">
                      <input
                        type="radio"
                        name="bank"
                        value={b.id}
                        checked={selectedBankId === b.id}
                        onChange={() => {
                          setSelectedBankId(b.id);
                          setSession(null);
                          setScrapeInfo(null);
                          setError("");
                        }}
                      />
                      <span className="radio-label">
                        <strong>
                          {b.code} – {b.name}
                        </strong>
                      </span>
                    </label>
                  ))}
                  {!loading && !banks.length && (
                    <p className="sidebar-text">No banks available</p>
                  )}
                </div>
              </section>

              {/* Setting Section */}
              <section className="sidebar-section">
                <ScrapingPanel
                  key={selectedBankId || "no-bank"}
                  selectedBankId={selectedBankId}
                  session={session}
                  setSession={setSession}
                  scrapeInfo={scrapeInfo}
                  setScrapeInfo={setScrapeInfo}
                  error={error}
                  setError={setError}
                  loading={loading}
                  setLoading={setLoading}
                  onBrowserScreenshotChange={setBrowserScreenshot}
                  onCurrentStepChange={setCurrentStep}
                  onFullscreenChange={setIsFullscreen}
                  onLogAdd={(log) => {
                    setLogs((prev) => [...prev, log]);
                  }}
                  logs={logs}
                  setLogs={setLogs}
                />
              </section>
            </aside>

            {/* Right Content Area */}
            <main className="content-area">
              <div className="content-split">
                {/* Left: Streaming Browser (Smaller) */}
                <section className="content-section streaming-section">
                  <h2 className="content-heading">Streaming Browser</h2>
                  <div className="streaming-container">
                    {session &&
                    (currentStep === "preparing" ||
                      currentStep === "scraping") &&
                    browserScreenshot ? (
                      <div
                        className={`browser-stream-wrapper ${
                          isFullscreen ? "fullscreen" : ""
                        }`}
                      >
                        <div className="browser-stream-header">
                          <button
                            className="fullscreen-toggle"
                            onClick={() => {
                              setIsFullscreen(!isFullscreen);
                            }}
                            title={
                              isFullscreen
                                ? "Exit Fullscreen"
                                : "Enter Fullscreen"
                            }
                          >
                            {isFullscreen ? "⤓ Exit" : "⤢ Fullscreen"}
                          </button>
                        </div>
                        <div className="browser-view">
                          <img
                            src={browserScreenshot}
                            alt="Browser activity"
                            className="browser-screenshot"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="streaming-placeholder">
                        <div className="placeholder-content">
                          <span className="placeholder-icon">📺</span>
                          <p>
                            Browser stream will appear here when scraping starts
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </section>

                {/* Right: Log Section */}
                <section className="content-section log-section">
                  <h2 className="content-heading">Activity Log</h2>
                  <div className="log-container">
                    {logs.length === 0 ? (
                      <div className="log-placeholder">
                        <div className="placeholder-content">
                          <span className="placeholder-icon">📋</span>
                          <p>Log akan muncul di sini saat scraping dimulai</p>
                        </div>
                      </div>
                    ) : (
                      <div className="log-list" ref={logListRef}>
                        {logs.map((log, index) => (
                          <div
                            key={index}
                            className={`log-item log-${log.type}`}
                          >
                            <span className="log-time">{log.time}</span>
                            <span className="log-message">{log.message}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </section>
              </div>
            </main>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
