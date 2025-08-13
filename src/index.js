const app = require('./app');
const config = require('./config/config');
const logger = require('./config/logger');
const { testConnection, sequelize } = require('./config/database');
const { initializeDatabase } = require('./models');

let server;

const startServer = async () => {
  try {
    // Test database connection
    await testConnection();
    
    // Initialize database (sync in development mode)
    await initializeDatabase();
    
    // Start server
    server = app.listen(config.port, () => {
      logger.info(`Listening to port ${config.port}`);
    });
  } catch (error) {
    logger.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Server closed');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error(error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);

process.on('SIGTERM', () => {
  logger.info('SIGTERM received');
  if (server) {
    server.close();
  }
});
