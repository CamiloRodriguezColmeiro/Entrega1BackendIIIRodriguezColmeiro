import { Router } from "express";
import Pet from "../dao/models/Pet.model.js";
import User from "../dao/models/User.model.js";
import { generateMockUsers } from "../mocks/mockingUsers.js";
import { faker } from "@faker-js/faker";

const router = Router();

router.get("/mockingpets", (req, res) => {
  const pets = [];

  for (let i = 0; i < 50; i++) {
    pets.push({
      name: faker.animal.petName(),
      type: faker.animal.type(),
      age: faker.number.int({ min: 1, max: 15 }),
    });
  }

  res.json({ status: "success", pets });
});


router.get("/mockingusers", (req, res) => {
  const users = generateMockUsers(50);
  res.json({ status: "success", users });
});


router.post("/generateData", async (req, res) => {
  const { users, pets } = req.body;

  try {
    const usersToInsert = generateMockUsers(users);

    const insertedUsers = await User.insertMany(usersToInsert);

    const petsToInsert = [];

    for (let i = 0; i < pets; i++) {
      petsToInsert.push({
        name: faker.animal.petName(),
        type: faker.animal.type(),
        age: faker.number.int({ min: 1, max: 15 }),
      });
    }

    const insertedPets = await Pet.insertMany(petsToInsert);

    res.json({
      status: "success",
      insertedUsers: insertedUsers.length,
      insertedPets: insertedPets.length
    });
  } catch (error) {
    res.status(500).json({ status: "error", error });
  }
});

export default router;