export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('gameRule', {
    idGameRule: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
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
    rules: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    }
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('gameRule');
}
