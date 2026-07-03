import express from "express";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

// GET /api/users/me
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/users/me  -- complete/update profile (User info screen)
router.put("/me", protect, async (req, res) => {
  try {
    const { fullName, dateOfBirth, gender, location, agreedToTerms } = req.body;

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({ message: "Full name is required" });
    }
    if (!agreedToTerms) {
      return res.status(400).json({ message: "You must agree to Terms of Service and Privacy Policy" });
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        fullName,
        dateOfBirth,
        gender,
        location,
        agreedToTerms,
        isProfileComplete: true,
      },
      { new: true, runValidators: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ message: "Account created", user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
