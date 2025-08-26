export async function up(queryInterface, Sequelize) {
  await queryInterface.addColumn("card", "amount", {
    type: Sequelize.INTEGER,
    allowNull: false,
    defaultValue: 0, 
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.removeColumn("card", "amount");
}
