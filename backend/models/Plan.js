import mongoose from "mongoose";

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tag: { type: String, default: "" }, // e.g. "Recommended"
    coverageAmount: { type: Number, required: true }, // in rupees
    monthlyPremium: { type: Number, required: true },
    waitingPeriodDays: { type: Number, default: 30 },
    description: { type: String, default: "" },
    benefits: { type: [String], default: [] },
    networkHospitals: { type: Number, default: 8500 },
    imageUrl: { type: String, default: "" },
    category: { type: String, default: "Individual" }, // Individual, Family, Senior Care
  },
  { timestamps: true }
);

export default mongoose.model("Plan", planSchema);
