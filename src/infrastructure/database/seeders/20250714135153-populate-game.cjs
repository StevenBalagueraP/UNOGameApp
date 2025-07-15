'use strict';

/** @type {import('sequelize-cli').Seeder} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const games = await queryInterface.sequelize.query(
      `SELECT name FROM game WHERE name IN ('The Legend of Zelda: Breath of the Wild', 'God of War', 'Minecraft');`
    );

    const existingNames = games[0].map(game => game.name);
    const dataToInsert = getGamesToInsert(existingNames);

    if (dataToInsert.length > 0) {
      await queryInterface.bulkInsert('game', dataToInsert, {});
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('game', {
      name: ['The Legend of Zelda: Breath of the Wild', 'God of War', 'Minecraft']
    });
  }
};

function getGamesToInsert(existingNames = []) {
  const allGames = [
    {
      name: 'The Legend of Zelda: Breath of the Wild',
      description: 'Open-world action-adventure game by Nintendo.',
      gender: 'Adventure',
      platform: 'Nintendo Switch'
    },
    {
      name: 'God of War',
      description: 'Action game set in Norse mythology, featuring Kratos.',
      gender: 'Action',
      platform: 'PlayStation 4'
    },
    {
      name: 'Minecraft',
      description: 'Sandbox game focused on creativity and exploration.',
      gender: 'Sandbox',
      platform: 'Multi-platform'
    }
  ];
  return allGames.filter(game => !existingNames.includes(game.name));
}
