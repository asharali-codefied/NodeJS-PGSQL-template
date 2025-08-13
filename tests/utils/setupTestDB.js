const { sequelize } = require('../../src/config/database');
const { User, Token } = require('../../src/models');

const setupTestDB = () => {
  beforeAll(async () => {
    await sequelize.authenticate();
  });

  beforeEach(async () => {
    // Clear all tables
    await Token.destroy({ where: {}, force: true });
    await User.destroy({ where: {}, force: true });
  });

  afterAll(async () => {
    await sequelize.close();
  });
};

module.exports = setupTestDB;
