require("dotenv").config();
const express = require("express");
const { createServer } = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const cookieParser = require("cookie-parser");

const {
  errorHandler,
  notFoundHandler,
} = require("./middlewares/error-handler");
const routes = require("./routes");

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  },
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    credentials: true,
  })
);
app.use(compression());
app.use(morgan("dev"));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api", routes);

// Socket.IO connection handling
io.on("connection", (socket) => {
  console.log(`[Socket.IO] Client connected: ${socket.id}`);

  // Join session room when client subscribes
  socket.on("subscribe-session", (sessionId) => {
    socket.join(`session:${sessionId}`);
    console.log(`[Socket.IO] Client ${socket.id} subscribed to session ${sessionId}`);
    console.log(`[Socket.IO] Room 'session:${sessionId}' now has ${io.sockets.adapter.rooms.get(`session:${sessionId}`)?.size || 0} client(s)`);
    
    // Send confirmation to client
    socket.emit("subscribed", { sessionId, success: true });
  });

  // Leave session room when client unsubscribes
  socket.on("unsubscribe-session", (sessionId) => {
    socket.leave(`session:${sessionId}`);
    console.log(`[Socket.IO] Client ${socket.id} unsubscribed from session ${sessionId}`);
  });

  socket.on("disconnect", (reason) => {
    console.log(`[Socket.IO] Client disconnected: ${socket.id}, reason: ${reason}`);
  });

  socket.on("error", (error) => {
    console.error(`[Socket.IO] Socket error for ${socket.id}:`, error);
  });
});

// Make io available to routes via app.locals
app.locals.io = io;

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV}`);
  console.log(`🔌 Socket.IO server ready`);
});

module.exports = { app, io };
