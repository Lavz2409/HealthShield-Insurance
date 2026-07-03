import express from "express";
import Plan from "../models/Plan.js";

const router = express.Router();

// GET /api/plans - list all plans (optionally filter by category)
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const plans = await Plan.find(filter).sort({ createdAt: 1 });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/plans/:id - single plan details (Details screen)
router.get("/:id", async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id);
    if (!plan) return res.status(404).json({ message: "Plan not found" });
    res.json(plan);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
