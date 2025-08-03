export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn('gameRule', 'isStarted', {
    type: Sequelize.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.removeColumn('gameRule', 'isStarted');
}
