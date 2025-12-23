// Import browserStore from scraping service
// Note: We need to access it after scraping.service is loaded
let browserStore;
try {
  const scrapingService = require('./scraping.service');
  browserStore = scrapingService.browserStore;
} catch (e) {
  console.error('[browser-stream] Failed to import browserStore:', e);
}

// Store for active screenshot streams per session
const activeStreams = new Map();

/**
 * Start streaming screenshots for a session
 * @param {string} sessionId - Scraping session ID
 * @param {object} io - Socket.IO server instance
 * @param {number} interval - Screenshot interval in ms (default: 500ms)
 */
function startScreenshotStream(sessionId, io, interval = 500) {
  // Check if stream already exists
  if (activeStreams.has(sessionId)) {
    console.log(`[browser-stream] Stream already active for session ${sessionId}`);
    return;
  }

  const streamInterval = setInterval(async () => {
    try {
      const storeEntry = browserStore.get(sessionId);
      if (!storeEntry || !storeEntry.page) {
        console.warn(`[browser-stream] Browser not found for session ${sessionId}`);
        stopScreenshotStream(sessionId);
        return;
      }

      const { page } = storeEntry;
      
      // Capture screenshot as base64
      // Note: PNG format doesn't support quality parameter, only JPEG does
      const screenshot = await page.screenshot({
        encoding: 'base64',
        fullPage: false, // Only visible viewport for better performance
        type: 'jpeg', // Use JPEG for better compression
        quality: 80, // Reduce quality for faster transmission (only works with JPEG)
      });

      // Emit screenshot to room (session-specific)
      const room = `session:${sessionId}`;
      const roomSize = io.sockets.adapter.rooms.get(room)?.size || 0;
      
      if (roomSize > 0) {
        io.to(room).emit('browser-screenshot', {
          sessionId,
          screenshot: `data:image/jpeg;base64,${screenshot}`,
          timestamp: Date.now(),
        });
        // Log every 10th screenshot to reduce console spam
        if (Math.random() < 0.1) {
          console.log(`[browser-stream] Screenshot sent to ${roomSize} client(s) in room '${room}'`);
        }
      } else {
        // Log warning if no clients in room (but don't spam)
        if (Math.random() < 0.1) {
          console.warn(`[browser-stream] No clients in room '${room}' for session ${sessionId}`);
        }
      }
    } catch (error) {
      console.error(`[browser-stream] Error capturing screenshot for session ${sessionId}:`, error);
      // Don't stop stream on error, just log it
    }
  }, interval);

  activeStreams.set(sessionId, streamInterval);
  console.log(`[browser-stream] Started screenshot stream for session ${sessionId} (interval: ${interval}ms)`);
}

/**
 * Stop streaming screenshots for a session
 * @param {string} sessionId - Scraping session ID
 */
function stopScreenshotStream(sessionId) {
  const streamInterval = activeStreams.get(sessionId);
  if (streamInterval) {
    clearInterval(streamInterval);
    activeStreams.delete(sessionId);
    console.log(`[browser-stream] Stopped screenshot stream for session ${sessionId}`);
  }
}

/**
 * Stop all active streams (cleanup)
 */
function stopAllStreams() {
  for (const [sessionId, interval] of activeStreams.entries()) {
    clearInterval(interval);
    console.log(`[browser-stream] Stopped stream for session ${sessionId}`);
  }
  activeStreams.clear();
}

module.exports = {
  startScreenshotStream,
  stopScreenshotStream,
  stopAllStreams,
};

