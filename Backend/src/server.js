// Load and validate env vars first — will exit if required vars are missing
const env = require('./config/env');
const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const { initSocket } = require('./services/socket');
const { startCronJobs } = require('./services/cronJobs');

const PORT = env.PORT;

async function startServer() {
  // 1. Connect to MongoDB Atlas
  await connectDB();

  // 2. Create HTTP server from Express app
  const httpServer = http.createServer(app);

  // 3. Initialize Socket.IO (attaches io to app.locals.io for controllers)
  initSocket(httpServer, app);

  // 4. Start cron jobs (low stock email checker)
  startCronJobs();

  // 5. Start listening
  httpServer.listen(PORT, () => {
    console.log(`\n🍕 Pizza App API running on http://localhost:${PORT}`);
    console.log(`   Environment: ${env.NODE_ENV}`);
    console.log(`   CORS Origin: ${env.CLIENT_ORIGIN}`);
    console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('[Server] SIGTERM received. Shutting down gracefully...');
    httpServer.close(() => {
      console.log('[Server] HTTP server closed.');
      process.exit(0);
    });
  });
}

startServer().catch((err) => {
  console.error('[Server] Failed to start:', err);
  process.exit(1);
});
