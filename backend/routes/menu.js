// routes/menu.js
import express from "express";
import MenuItem from "../models/MenuItem.js";

const router = express.Router();

// GET /api/menu
router.get("/", async (req, res) => {
  try {
    const items = await MenuItem.find().sort({ createdAt: 1 });
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
