/** @type {import('sequelize-cli').Migration} */
export async function up(queryInterface, Sequelize) {
  await queryInterface.changeColumn("turnHistory", "idCard", {
    type: Sequelize.INTEGER,
    allowNull: true,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.changeColumn("turnHistory", "idCard", {
    type: Sequelize.INTEGER,
    allowNull: false,
  });
}
