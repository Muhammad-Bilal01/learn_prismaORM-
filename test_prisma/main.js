const { PrismaClient } = require("@prisma/client/default.js");

const prisma = new PrismaClient();

// Works on prisma : 5.9.1

async function main() {
  // ... you will write your Prisma Client queries here
  //   const newUser = await prisma.user.create({
  //     data: {
  //       name: "Alice",
  //       email: "alice@prisma.io",
  //     },
  //   });

  //   console.log("NewUsers", newUser);

  //   const createMany = await prisma.user.createMany({
  //     data: [
  //       {
  //         name: "Alice",
  //         email: "alice@gmail.com",
  //       },
  //       {
  //         name: "Bob",
  //         email: "bob@gmail.com",
  //       },
  //     ],
  //   });

  //   const allUsers = await prisma.user.findMany();
  //   console.log(allUsers);

  const user = await prisma.user.findUnique({
    where: { id: 2 },
  });
  console.log(user);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
