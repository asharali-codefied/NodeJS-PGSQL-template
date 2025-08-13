const { Sequelize } = require('sequelize');
const config = require('./config');
const logger = require('./logger');

const sequelize = new Sequelize(config.postgres);

// Test the connection
const testConnection = async () => {
  try {
    await sequelize.authenticate();
    logger.info('Connected to PostgreSQL database');
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    throw error;
  }
};

// Sequelize CLI configuration
const sequelizeConfig = {
  development: {
    username: config.postgres.username,
    password: config.postgres.password,
    database: config.postgres.database,
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: config.postgres.logging,
    pool: config.postgres.pool,
  },
  test: {
    username: config.postgres.username,
    password: config.postgres.password,
    database: config.postgres.database,
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: false,
    pool: config.postgres.pool,
  },
  production: {
    username: config.postgres.username,
    password: config.postgres.password,
    database: config.postgres.database,
    host: config.postgres.host,
    port: config.postgres.port,
    dialect: config.postgres.dialect,
    logging: false,
    pool: config.postgres.pool,
  },
};

module.exports = {
  sequelize,
  testConnection,
  sequelizeConfig,
}; 