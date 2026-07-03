import express from "express";
import Payment from "../models/Payment.js";
import Policy from "../models/Policy.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

const generateTxnId = () => `TXN${Math.floor(100000000 + Math.random() * 899999999)}`;

const GST_RATE = 0.18;
const PROMO_CODES = {
  HEALTH10: 0.1,
  WELCOME5: 0.05,
};

// POST /api/payments/quote -- compute premium breakdown for a policy (Payment screen)
// body: { policyId, promoCode }
router.post("/quote", protect, async (req, res) => {
  try {
    const { policyId, promoCode } = req.body;
    const policy = await Policy.findOne({ _id: policyId, user: req.userId }).populate("plan");
    if (!policy) return res.status(404).json({ message: "Policy not found" });

    const basePremium = Math.round(policy.plan.monthlyPremium * 12 * policy.policyTermYears * 0.75);
    // ^ approximated annual premium base, discounted vs. 12x monthly sticker price
    const gstAmount = Math.round(basePremium * GST_RATE);

    let discountAmount = 0;
    const code = (promoCode || "").trim().toUpperCase();
    if (code && PROMO_CODES[code]) {
      discountAmount = Math.round(basePremium * PROMO_CODES[code]);
    }

    const totalPayable = basePremium + gstAmount - discountAmount;

    res.json({
      policyId,
      basePremium,
      gstAmount,
      gstRate: GST_RATE,
      discountAmount,
      promoValid: Boolean(code && PROMO_CODES[code]),
      totalPayable,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/payments -- process payment (simulated)
// body: { policyId, method, promoCode, billingAddress, cardLast4, simulateFailure }
router.post("/", protect, async (req, res) => {
  try {
    const {
      policyId,
      method,
      promoCode,
      billingAddress,
      cardLast4,
      simulateFailure,
    } = req.body;

    const policy = await Policy.findOne({ _id: policyId, user: req.userId }).populate("plan");
    if (!policy) return res.status(404).json({ message: "Policy not found" });

    const basePremium = Math.round(policy.plan.monthlyPremium * 12 * policy.policyTermYears * 0.75);
    const gstAmount = Math.round(basePremium * GST_RATE);

    let discountAmount = 0;
    const code = (promoCode || "").trim().toUpperCase();
    if (code && PROMO_CODES[code]) {
      discountAmount = Math.round(basePremium * PROMO_CODES[code]);
    }
    const totalPayable = basePremium + gstAmount - discountAmount;

    // Simulate gateway outcome:
    // - explicit simulateFailure flag from the client (e.g. a "test failure" button), or
    // - a card ending in 0000 is treated as a bank decline for demo purposes,
    // - otherwise a small random failure chance, like a real gateway.
    const isFailure =
      simulateFailure === true ||
      cardLast4 === "0000" ||
      Math.random() < 0.08;

    const payment = await Payment.create({
      transactionId: generateTxnId(),
      user: req.userId,
      policy: policy._id,
      basePremium,
      gstAmount,
      discountAmount,
      totalPayable,
      method,
      promoCode: code,
      billingAddress,
      status: isFailure ? "failed" : "success",
      failureReason: isFailure ? "Transaction declined by your bank." : "",
    });

    if (!isFailure) {
      policy.status = "active";
      await policy.save();
    }

    res.status(isFailure ? 402 : 201).json({
      message: isFailure ? "Payment failed" : "Payment successful",
      payment,
      policy,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/payments/:transactionId -- fetch a receipt
router.get("/:transactionId", protect, async (req, res) => {
  try {
    const payment = await Payment.findOne({
      transactionId: req.params.transactionId,
      user: req.userId,
    }).populate({ path: "policy", populate: { path: "plan" } });
    if (!payment) return res.status(404).json({ message: "Transaction not found" });
    res.json(payment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
