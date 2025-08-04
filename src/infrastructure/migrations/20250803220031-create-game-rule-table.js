export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('gameRule', {
    idGameRule: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    idGameManager: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'gameManager',
        key: 'idGameManager',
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
    rules: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    status: {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: 'WAITING',
    },
    currentPlayer: {
      type: Sequelize.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('gameRule');
}
