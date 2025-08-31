/** @type {import('sequelize').Migration} */
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("userCard", {
    idUserCard: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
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
  await queryInterface.dropTable("userCard");
}
