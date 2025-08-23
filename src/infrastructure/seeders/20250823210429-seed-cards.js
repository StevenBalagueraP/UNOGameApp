export async function up(queryInterface, Sequelize) {
  const idGameManager = 15;
  const cards = [];
  const now = new Date();

  const colors = ["Blue", "Green", "Red", "Yellow"];
  for (const color of colors) {
    for (let value = 1; value <= 9; value++) {
      cards.push({
        color,
        value: value.toString(),
        idGameManager,
        amount: 18,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  const specials = [
    "TAP DOUBLE",
    "REVERSE",
    "SKIP TURN",
    "COLOR DISCARD",
  ];
  for (const color of colors) {
    for (const special of specials) {
      cards.push({
        color,
        value: special,
        idGameManager,
        amount: 8,
        createdAt: now,
        updatedAt: now,
      });
    }
  }

  cards.push({
    color: "Wild",
    value: "WILD",
    idGameManager,
    amount: 4,
    createdAt: now,
    updatedAt: now,
  });

  cards.push({
    color: "Wild",
    value: "PRESS AND ATTACK",
    idGameManager,
    amount: 4,
    createdAt: now,
    updatedAt: now,
  });

  cards.push(
    {
      color: "None",
      value: "Card Launcher",
      idGameManager,
      amount: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      color: "None",
      value: "Launcher Front Cover",
      idGameManager,
      amount: 1,
      createdAt: now,
      updatedAt: now,
    },
    {
      color: "None",
      value: "Instructions",
      idGameManager,
      amount: 1,
      createdAt: now,
      updatedAt: now,
    }
  );

  await queryInterface.bulkInsert("card", cards, {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete("card", null, {});
}
