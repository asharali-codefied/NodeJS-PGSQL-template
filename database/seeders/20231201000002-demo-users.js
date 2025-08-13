'use strict';

const bcrypt = require('bcryptjs');
const faker = require('faker');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password123', 8);
    
    const demoUsers = [
      {
        name: 'John Doe',
        email: 'john.doe@example.com',
        password: hashedPassword,
        role: 'user',
        isEmailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: hashedPassword,
        role: 'user',
        isEmailVerified: false,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Bob Johnson',
        email: 'bob.johnson@example.com',
        password: hashedPassword,
        role: 'user',
        isEmailVerified: true,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    await queryInterface.bulkInsert('users', demoUsers, {});
  },

  async down(queryInterface, Sequelize) {
    const emails = [
      'john.doe@example.com',
      'jane.smith@example.com',
      'bob.johnson@example.com'
    ];
    
    await queryInterface.bulkDelete('users', {
      email: {
        [Sequelize.Op.in]: emails
      }
    }, {});
  }
}; 