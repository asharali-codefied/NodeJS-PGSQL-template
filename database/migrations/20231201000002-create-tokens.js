'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tokens', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      token: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      type: {
        type: Sequelize.ENUM('REFRESH', 'RESET_PASSWORD', 'VERIFY_EMAIL'),
        allowNull: false
      },
      expires: {
        type: Sequelize.DATE,
        allowNull: false
      },
      blacklisted: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // Add indexes
    await queryInterface.addIndex('tokens', ['token']);
    await queryInterface.addIndex('tokens', ['userId']);
    await queryInterface.addIndex('tokens', ['type']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tokens');
  }
}; 