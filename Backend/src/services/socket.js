const { Server } = require('socket.io');
const { CLIENT_ORIGIN } = require('../config/env');

let io = null;

/**
 * Initialize Socket.IO attached to the HTTP server.
 * Called once in server.js. The io instance is stored module-level
 * and also on app.locals so controllers can access it via req.app.locals.io.
 */
const initSocket = (httpServer, app) => {
  io = new Server(httpServer, {
    cors: {
      origin: CLIENT_ORIGIN,
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket) => {
    console.log(`[Socket.IO] Client connected: ${socket.id}`);

    /**
     * User joins a private room identified by their userId.
     * Admin emits order:status-updated to that room when status changes.
     * The client should emit 'join' with their userId right after connecting.
     */
    socket.on('join', (userId) => {
      if (userId) {
        socket.join(userId.toString());
        console.log(`[Socket.IO] User ${userId} joined room`);
      }
    });

    socket.on('disconnect', () => {
      console.log(`[Socket.IO] Client disconnected: ${socket.id}`);
    });
  });

  // Attach io to express app for access in controllers
  app.locals.io = io;

  console.log('[Socket.IO] Initialized');
  return io;
};

/**
 * Emit an order status update to a specific user's socket room.
 * @param {object} ioInstance - the Socket.IO server instance
 * @param {string} userId - the user's MongoDB _id (room name)
 * @param {object} payload - { orderId, orderStatus }
 */
const emitOrderStatusUpdate = (ioInstance, userId, payload) => {
  if (ioInstance) {
    ioInstance.to(userId.toString()).emit('order:status-updated', payload);
    console.log(`[Socket.IO] Emitted order:status-updated to user ${userId}`, payload);
  }
};

module.exports = { initSocket, emitOrderStatusUpdate };
