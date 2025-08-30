/** @type {import('sequelize').Migration} */
export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("requestTracking", {
    idTracking: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    endpointAccess: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    requestMethod: {
      type: Sequelize.STRING,
      allowNull: false,
    },
    statusCode: {
      type: Sequelize.INTEGER,
      allowNull: false,
    },
    responseTimeMs: {
      type: Sequelize.FLOAT,
      allowNull: false,
    },
    timestamp: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: "user",   // 👈 nombre de la tabla de usuarios
        key: "idUser",   // 👈 columna de la PK en esa tabla
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL", // si borras user, el request queda pero sin userId
    },
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("requestTracking");
}
