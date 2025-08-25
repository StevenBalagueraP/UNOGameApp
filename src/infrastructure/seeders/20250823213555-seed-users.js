import bcrypt from "bcrypt";

export async function up(queryInterface, Sequelize) {
  const now = new Date();
  const hashedPassword = await bcrypt.hash("11062005", 10);

  const data = [
    { userName: "Maria", email: "maria@mail.com" },
    { userName: "Juan", email: "juan@mail.com" },
    { userName: "Carlos", email: "carlos@mail.com" },
    { userName: "Laura", email: "laura@mail.com" },
    { userName: "Andres", email: "andres@mail.com" },
    { userName: "Camila", email: "camila@mail.com" },
    { userName: "Sofia", email: "sofia@mail.com" },
    { userName: "Mateo", email: "mateo@mail.com" },
    { userName: "Diego", email: "diego@mail.com" },
    { userName: "Valentina", email: "valentina@mail.com" },
  ];

  for (const u of data) {
    const existing = await queryInterface.sequelize.query(
      "SELECT idUser FROM `user` WHERE email = :email",
      {
        replacements: { email: u.email },
        type: queryInterface.sequelize.QueryTypes.SELECT,
      }
    );

    if (existing.length === 0) {
      await queryInterface.bulkInsert("user", [
        {
          userName: u.userName,
          email: u.email,
          password: hashedPassword,
          createdAt: now,
          updatedAt: now,
        },
      ]);
    }
  }
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete("user", null, {});
}
