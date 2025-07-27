export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("card", {
    idCard: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false
    },
    color: {
      type: Sequelize.STRING,
      allowNull: false
    },
    value: {
      type: Sequelize.STRING,
      allowNull: false
    },
    idGameManager: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "gameManager",
        key: "idGameManager"
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE"
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP")
    }
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("card");
}
