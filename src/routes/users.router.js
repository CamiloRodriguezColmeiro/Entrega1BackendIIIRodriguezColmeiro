import { Router } from "express";
import User from "../dao/models/User.model.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json({ status: "success", users });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

router.get("/:uid", async (req, res) => {
  try {
    const user = await User.findById(req.params.uid);
    if (!user) return res.status(404).json({ status: "error", message: "User not found" });

    res.json({ status: "success", user });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

router.post("/", async (req, res) => {
  try {
    const newUser = await User.create(req.body);
    res.json({ status: "success", newUser });
  } catch (err) {
    res.status(500).json({ status: "error", error: err });
  }
});

export default router;