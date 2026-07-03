import express from "express";
import Policy from "../models/Policy.js";
import Plan from "../models/Plan.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

const generatePolicyNumber = () =>
  `HS-${Math.floor(100000 + Math.random() * 899999)}`;

// GET /api/policies -- list current user's policies (Home / Policies screen)
router.get("/", protect, async (req, res) => {
  try {
    const policies = await Policy.find({ user: req.userId })
      .populate("plan")
      .sort({ createdAt: -1 });
    res.json(policies);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/policies/:id
router.get("/:id", protect, async (req, res) => {
  try {
    const policy = await Policy.findOne({ _id: req.params.id, user: req.userId }).populate(
      "plan"
    );
    if (!policy) return res.status(404).json({ message: "Policy not found" });
    res.json(policy);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/policies -- start buying/renewing a plan, creates a pending policy
// body: { planId, policyTermYears }
router.post("/", protect, async (req, res) => {
  try {
    const { planId, policyTermYears = 1 } = req.body;
    const plan = await Plan.findById(planId);
    if (!plan) return res.status(404).json({ message: "Plan not found" });

    const validUntil = new Date();
    validUntil.setFullYear(validUntil.getFullYear() + Number(policyTermYears));

    const policy = await Policy.create({
      policyNumber: generatePolicyNumber(),
      user: req.userId,
      plan: plan._id,
      planName: plan.name,
      coverageAmount: plan.coverageAmount,
      policyTermYears,
      status: "pending",
      validUntil,
    });

    const populated = await policy.populate("plan");
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
