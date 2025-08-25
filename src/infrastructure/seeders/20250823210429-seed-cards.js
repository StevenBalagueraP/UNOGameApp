export async function up(queryInterface, Sequelize) {
  const idGameManager = 15;
  const cards = [];
  const now = new Date();

  const colors = ["Blue", "Red", "Green", "Yellow"];

  for (const color of colors) {
    for (let value = 1; value <= 9; value++) {
      cards.push({
        color,
        value: value.toString(),
        idGameManager,
        amount: 2,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  const specials = ["Draw Two", "Reverse", "Skip"];
  for (const color of colors) {
    for (const special of specials) {
      cards.push({
        color,
        value: special,
        idGameManager,
        amount: 2,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  cards.push({
    color: "Wild",
    value: "Wild",
    idGameManager,
    amount: 4,
    createdAt: now,
    updatedAt: now,
  });

  cards.push({
    color: "Wild",
    value: "Wild Draw Four",
    idGameManager,
    amount: 4,
    createdAt: now,
    updatedAt: now,
  });

  await queryInterface.bulkInsert("card", cards, {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete("card", null, {});
}
