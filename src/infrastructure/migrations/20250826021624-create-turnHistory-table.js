export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("turnHistory", {
    idTurnHistoryModel: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    idCard: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "card",
        key: "idCard",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    idUser: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "user",
        key: "idUser",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    idGameRule: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "gameRule",
        key: "idGameRule",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    action: {
      type: Sequelize.STRING,
      allowNull: false,
    },
  });
}

export async function down(queryInterface) {
  await queryInterface.dropTable("turnHistory");
}
