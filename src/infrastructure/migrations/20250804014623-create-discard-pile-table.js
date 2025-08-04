export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable('discardPile', {
    idDiscardPile: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
      field: 'idDiscardPile',
    },
    idGameRule: {
      type: Sequelize.INTEGER,
      allowNull: false,
      field: 'idGameRule',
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
      field: 'idUser',
      references: {
        model: 'user',
        key: 'idUser',
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
    idCard: {
      type: Sequelize.INTEGER,
      allowNull: false,
      field: 'idCard',
      references: {
        model: 'card',
        key: 'idCard',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
      defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
    },
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable('discardPile');
}
