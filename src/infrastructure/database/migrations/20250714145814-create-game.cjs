'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableDefinition = defineGameTable(Sequelize);
    await queryInterface.createTable('game', tableDefinition);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('game');
  }
};

function defineGameTable(Sequelize) {
  return {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    gender: {
      type: Sequelize.STRING,
      allowNull: false
    },
    platform: {
      type: Sequelize.STRING,
      allowNull: false
    }
  };
}
