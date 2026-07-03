import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Otp from "../models/Otp.js";

const router = express.Router();

const generateOtp = () => String(Math.floor(1000 + Math.random() * 9000)); // 4-digit

const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET || "dev_secret", { expiresIn: "30d" });

const sendOtpHandler = async (req, res) => {
  try {
    const { mobileNumber } = req.body;
    if (!mobileNumber || mobileNumber.trim().length < 10) {
      return res.status(400).json({ message: "Enter a valid mobile number" });
    }

    const code = generateOtp();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    // remove previous unverified codes for this number, then store fresh one
    await Otp.deleteMany({ mobileNumber, verified: false });
    await Otp.create({ mobileNumber, code, expiresAt });

    // NOTE: In production this would trigger an SMS gateway (e.g. Twilio/MSG91).
    // For local/demo use we log it and echo it back as devOtp.
    console.log(`[OTP] ${mobileNumber} -> ${code}`);

    res.json({
      message: "OTP sent successfully",
      maskedNumber: mobileNumber.replace(/(\d{2})\d{5}(\d{3})/, "$1XXXXX$2"),
      devOtp: process.env.NODE_ENV === "production" ? undefined : code,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/auth/send-otp  { mobileNumber }
router.post("/send-otp", sendOtpHandler);

// POST /api/auth/verify-otp  { mobileNumber, code }
router.post("/verify-otp", async (req, res) => {
  try {
    const { mobileNumber, code } = req.body;
    if (!mobileNumber || !code) {
      return res.status(400).json({ message: "Mobile number and code are required" });
    }

    const otpDoc = await Otp.findOne({ mobileNumber, code, verified: false }).sort({
      createdAt: -1,
    });

    if (!otpDoc) {
      return res.status(400).json({ message: "Invalid code" });
    }
    if (otpDoc.expiresAt < new Date()) {
      return res.status(400).json({ message: "Code expired, please resend" });
    }

    otpDoc.verified = true;
    await otpDoc.save();

    let user = await User.findOne({ mobileNumber });
    let isNewUser = false;
    if (!user) {
      user = await User.create({ mobileNumber });
      isNewUser = true;
    }

    const token = signToken(user._id);

    res.json({
      message: "Phone verified",
      token,
      isNewUser: isNewUser || !user.isProfileComplete,
      user,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/resend-otp  { mobileNumber }
router.post("/resend-otp", sendOtpHandler);

export default router;
