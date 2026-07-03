import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Plan from "./models/Plan.js";

dotenv.config();

const plans = [
  {
    name: "Health Shield Plus",
    tag: "Recommended",
    coverageAmount: 100000,
    monthlyPremium: 249,
    waitingPeriodDays: 30,
    description:
      "Comprehensive medical insurance covering hospitalization, daycare treatments, ambulance charges, and cashless treatment. Designed for peace of mind in 2026's rapidly evolving healthcare landscape.",
    benefits: [
      "Cashless Hospitalization",
      "Annual Health Check-up",
      "No Claim Bonus",
      "Pre & Post Hospitalization",
      "Daycare Procedures",
      "Emergency Ambulance",
    ],
    networkHospitals: 8500,
    category: "Individual",
    imageUrl: "hospital-corridor",
  },
  {
    name: "Family Health Plan",
    tag: "Popular",
    coverageAmount: 1000000,
    monthlyPremium: 799,
    waitingPeriodDays: 30,
    description:
      "Complete protection for your entire family's needs, covering every member under a single floater sum insured with cashless care nationwide.",
    benefits: [
      "Cashless Hospitalization",
      "Maternity Cover",
      "Newborn Cover",
      "Annual Health Check-up",
      "No Claim Bonus",
      "Pre & Post Hospitalization",
    ],
    networkHospitals: 8500,
    category: "Family",
    imageUrl: "family-walking",
  },
  {
    name: "Senior Care",
    tag: "",
    coverageAmount: 500000,
    monthlyPremium: 999,
    waitingPeriodDays: 60,
    description:
      "Specialized care for seniors, with wider coverage for age-related conditions, home nursing, and dedicated claim assistance.",
    benefits: [
      "Cashless Hospitalization",
      "Pre-Existing Disease Cover",
      "Home Nursing",
      "Annual Health Check-up",
      "Dedicated Claim Manager",
      "Emergency Ambulance",
    ],
    networkHospitals: 8500,
    category: "Senior Care",
    imageUrl: "senior-woman",
  },
];

const run = async () => {
  await connectDB();
  await Plan.deleteMany({});
  await Plan.insertMany(plans);
  console.log(`Seeded ${plans.length} plans`);
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
