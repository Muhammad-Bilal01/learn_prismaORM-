import express from "express";
import prisma from "./src/config/db/index.js";
import "dotenv/config";

// console.log(process.env.DATABASE_URL);

const app = express();

app.use(express.json());

app.post("/api/users", async (req, res) => {
  const { name, email } = req.body;
  try {
    const users = await prisma.user.create({
      data: {
        name,
        email,
      },
    });
    res.json(users);
  } catch (err) {
    console.log("Err", err);
    res.json({
      success: false,
      message: err,
    });
  }
});

app.get("/api/users", async (req, res) => {
  const { skip, take } = req.query;
  console.log(skip, take);

  const users = await prisma.user.findMany({
    skip: Number(skip),
    take: Number(take),
  });

  res.json(users);
});

app.listen(3000, () => {
  console.log("App listening on port 3000!");
});
