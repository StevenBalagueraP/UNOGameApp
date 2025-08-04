export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('playerGameManager', {
    idPlayerGameManager: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    idGameRule: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'gameRule',
        key: 'idGameRule',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    idUser: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'user',
        key: 'idUser',
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('playerGameManager');
}
