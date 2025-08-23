import bcrypt from "bcrypt";

export async function up(queryInterface, Sequelize) {
  const users = [];
  const now = new Date();

  // Hashear password antes de meterla en la BD
  const hashedPassword = await bcrypt.hash("11062005", 10); // 10 es el saltRounds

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
    users.push({
      userName: u.userName,
      email: u.email,
      password: hashedPassword, // <-- ahora está encriptada
      createdAt: now,
      updatedAt: now,
    });
  }

  await queryInterface.bulkInsert("user", users, {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete("user", null, {});
}
