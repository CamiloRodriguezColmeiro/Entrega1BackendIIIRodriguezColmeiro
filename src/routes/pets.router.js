import { Router } from "express";
import Pet from "../dao/models/Pet.model.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const pets = await Pet.find();
    res.json({ status: "success", pets });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

router.get("/:pid", async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.pid);
    if (!pet) return res.status(404).json({ status: "error", message: "Pet not found" });

    res.json({ status: "success", pet });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

router.post("/", async (req, res) => {
  try {
    const newPet = await Pet.create(req.body);
    res.json({ status: "success", newPet });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

export default router;