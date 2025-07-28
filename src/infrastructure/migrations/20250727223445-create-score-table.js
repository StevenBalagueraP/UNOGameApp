export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("score", {
    idScore: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    score: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    idPlayer: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "player",
        key: "idPlayer",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    idGameManager: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "gameManager",
        key: "idGameManager",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("score");
}
