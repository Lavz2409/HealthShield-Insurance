import mongoose from "mongoose";

const policySchema = new mongoose.Schema(
  {
    policyNumber: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: "Plan", required: true },
    planName: { type: String, required: true },
    coverageAmount: { type: Number, required: true },
    policyTermYears: { type: Number, default: 1 },
    status: {
      type: String,
      enum: ["active", "pending", "expired", "cancelled"],
      default: "pending",
    },
    startDate: { type: Date, default: Date.now },
    validUntil: { type: Date, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Policy", policySchema);
