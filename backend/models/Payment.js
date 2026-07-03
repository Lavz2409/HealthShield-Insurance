import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    transactionId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    policy: { type: mongoose.Schema.Types.ObjectId, ref: "Policy", required: true },
    basePremium: { type: Number, required: true },
    gstAmount: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    totalPayable: { type: Number, required: true },
    method: {
      type: String,
      enum: ["Card", "Net Banking", "UPI", "Wallets"],
      required: true,
    },
    promoCode: { type: String, default: "" },
    status: { type: String, enum: ["success", "failed", "pending"], default: "pending" },
    failureReason: { type: String, default: "" },
    billingAddress: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
