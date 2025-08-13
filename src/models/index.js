const { sequelize } = require('../config/database');
const User = require('./user.model');
const Token = require('./token.model');

// Define associations
User.hasMany(Token, { foreignKey: 'userId', as: 'tokens' });
Token.belongsTo(User, { foreignKey: 'userId', as: 'user' });

// Sync database (create tables if they don't exist) - only for development
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synchronized successfully');
  } catch (error) {
    console.error('Error synchronizing database:', error);
    throw error;
  }
};

// Function to check if we're in development mode and sync if needed
const initializeDatabase = async () => {
  const config = require('../config/config');
  
  // Only auto-sync in development mode
  if (config.env === 'development') {
    await syncDatabase();
  }
};

module.exports = {
  sequelize,
  User,
  Token,
  syncDatabase,
  initializeDatabase,
};
