import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim: true },
    mobileNumber: { type: String, required: true, unique: true, trim: true },
    dateOfBirth: { type: Date },
    gender: { type: String, enum: ["Male", "Female", "Other", ""], default: "" },
    location: { type: String, trim: true },
    agreedToTerms: { type: Boolean, default: false },
    isProfileComplete: { type: Boolean, default: false },
    avatarUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
