'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('games', [
      {
        name: 'The Legend of Zelda: Breath of the Wild',
        description: 'Open-world action-adventure game by Nintendo.',
        gender: 'Adventure',
        platform: 'Nintendo Switch',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'God of War',
        description: 'Action game set in Norse mythology, featuring Kratos.',
        gender: 'Action',
        platform: 'PlayStation 4',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Minecraft',
        description: 'Sandbox game focused on creativity and exploration.',
        gender: 'Sandbox',
        platform: 'Multi-platform',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('games', null, {});
  }
};
