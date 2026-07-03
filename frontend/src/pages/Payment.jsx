import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, User, CreditCard, Landmark, Smartphone, Wallet, QrCode, Minus } from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

const methods = [
  { key: "Card", label: "Card", icon: CreditCard },
  { key: "Net Banking", label: "Net Banking", icon: Landmark },
  { key: "UPI", label: "UPI", icon: Smartphone },
  { key: "Wallets", label: "Wallets", icon: Wallet },
];

const formatINR = (n) => `\u20B9${Number(n).toLocaleString("en-IN")}`;
const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function Payment() {
  const { policyId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [policy, setPolicy] = useState(null);
  const [method, setMethod] = useState("Card");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState(user?.fullName || "");
  const [promoCode, setPromoCode] = useState("");
  const [quote, setQuote] = useState(null);
  const [quoting, setQuoting] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const billingAddress = user?.location
    ? `${user.fullName || ""}, ${user.location}`
    : "Add your billing address";

  useEffect(() => {
    api
      .get(`/policies/${policyId}`)
      .then(({ data }) => setPolicy(data))
      .catch((err) => setError(err.response?.data?.message || "Could not load policy"));
  }, [policyId]);

  const fetchQuote = async (code) => {
    setQuoting(true);
    try {
      const { data } = await api.post("/payments/quote", { policyId, promoCode: code });
      setQuote(data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not calculate premium");
    } finally {
      setQuoting(false);
    }
  };

  useEffect(() => {
    if (policy) fetchQuote("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [policy]);

  const handleApplyPromo = () => fetchQuote(promoCode);

  const handlePay = async () => {
    setError("");
    setPaying(true);
    try {
      const cardLast4 = cardNumber.replace(/\D/g, "").slice(-4);
      const { data } = await api.post("/payments", {
        policyId,
        method,
        promoCode,
        billingAddress,
        cardLast4: method === "Card" ? cardLast4 : undefined,
      });
      navigate(`/payment/success/${data.payment.transactionId}`);
    } catch (err) {
      if (err.response?.status === 402) {
        navigate("/payment/failed", {
          state: {
            reason: err.response.data.payment?.failureReason,
            policyId,
          },
        });
      } else {
        setError(err.response?.data?.message || "Something went wrong. Please try again.");
      }
    } finally {
      setPaying(false);
    }
  };

  if (!policy) {
    return (
      <div className="min-h-screen flex items-center justify-center text-ink-soft text-sm">
        {error || "Loading..."}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex items-center justify-between px-5 pt-6 pb-3">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-brand font-semibold">
          <ArrowLeft className="w-5 h-5" /> Complete Your Payment
        </button>
        <span className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center text-ink-soft">
          <User className="w-4 h-4" />
        </span>
      </div>

      <div className="flex-1 px-5 pb-6 overflow-y-auto">
        {/* Policy summary */}
        <div className="bg-white rounded-2xl shadow-card p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-bold text-ink">{policy.planName}</p>
              <p className="text-xs text-ink-faint">Policy No: {policy.policyNumber}</p>
            </div>
            <span className="text-xs font-semibold bg-mint-soft text-mint px-2.5 py-1 rounded-full">
              {policy.status === "active" ? "Renewal" : "New"}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-y-2 text-sm">
            <div>
              <p className="text-ink-faint text-xs">Coverage Amount</p>
              <p className="font-semibold text-ink">{formatINR(policy.coverageAmount)}</p>
            </div>
            <div>
              <p className="text-ink-faint text-xs">Renewal Date</p>
              <p className="font-semibold text-ink">{formatDate(policy.validUntil)}</p>
            </div>
            <div>
              <p className="text-ink-faint text-xs">Policy Term</p>
              <p className="font-semibold text-ink">
                {policy.policyTermYears} Year{policy.policyTermYears > 1 ? "s" : ""}
              </p>
            </div>
          </div>
        </div>

        {/* Payment method */}
        <p className="text-xs font-bold text-ink-soft tracking-wide mb-2">SELECT PAYMENT METHOD</p>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {methods.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setMethod(key)}
              className={`flex flex-col items-center gap-1.5 py-4 rounded-xl border-2 ${
                method === key ? "border-brand bg-brand-sky/40" : "border-slate-200 bg-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${method === key ? "text-brand" : "text-ink-soft"}`} />
              <span className={`text-sm font-medium ${method === key ? "text-brand" : "text-ink-soft"}`}>
                {label}
              </span>
            </button>
          ))}
        </div>

        {method === "Card" && (
          <div className="bg-white rounded-2xl shadow-card p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-bold text-ink-soft tracking-wide">CARD DETAILS</p>
              <Minus className="w-4 h-4 text-ink-faint" />
            </div>
            <label className="text-xs text-ink-soft block mb-1">Card Number</label>
            <input
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value.replace(/[^\d]/g, "").slice(0, 16))}
              placeholder="XXXX XXXX XXXX 4589"
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 mb-3 outline-none focus:border-brand text-ink"
            />
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs text-ink-soft block mb-1">Expiry Date</label>
                <input
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-brand text-ink"
                />
              </div>
              <div>
                <label className="text-xs text-ink-soft block mb-1">CVV</label>
                <input
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, "").slice(0, 3))}
                  placeholder="123"
                  className="w-full border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-brand text-ink"
                />
              </div>
            </div>
            <label className="text-xs text-ink-soft block mb-1">Card Holder Name</label>
            <input
              value={cardName}
              onChange={(e) => setCardName(e.target.value)}
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-brand text-ink"
            />
          </div>
        )}

        <button className="w-full bg-brand-sky/50 rounded-xl px-4 py-3 flex items-center gap-3 mb-4 text-left">
          <QrCode className="w-5 h-5 text-brand" />
          <span className="flex-1 text-sm text-ink-soft">Scan QR Code for faster payment</span>
          <span className="text-brand text-sm font-semibold">Open Scanner</span>
        </button>

        <div className="bg-white rounded-2xl shadow-card p-4 mb-4">
          <p className="text-xs font-bold text-ink-soft tracking-wide mb-2">BILLING ADDRESS</p>
          <p className="text-sm font-semibold text-ink">{user?.fullName}</p>
          <p className="text-sm text-ink-soft">{user?.location || "No address on file"}</p>
          <button className="text-brand text-xs font-semibold mt-2">Edit Address</button>
        </div>

        <div className="bg-white rounded-2xl shadow-card p-4 mb-4">
          <p className="text-xs font-bold text-ink-soft tracking-wide mb-2">PROMO CODE</p>
          <div className="flex gap-2">
            <input
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="Enter code"
              className="flex-1 border border-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-brand text-ink text-sm"
            />
            <button
              onClick={handleApplyPromo}
              className="bg-brand text-white font-semibold text-sm px-4 rounded-lg"
            >
              Apply
            </button>
          </div>
          {quote && promoCode && !quote.promoValid && (
            <p className="text-xs text-red-500 mt-2">Invalid or expired promo code</p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-card p-4 mb-4">
          <p className="text-xs font-bold text-ink-soft tracking-wide mb-3">PREMIUM DETAILS</p>
          {quoting || !quote ? (
            <p className="text-sm text-ink-faint">Calculating...</p>
          ) : (
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-soft">Base Premium</span>
                <span className="text-ink">{formatINR(quote.basePremium)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-soft">GST (18%)</span>
                <span className="text-ink">{formatINR(quote.gstAmount)}</span>
              </div>
              {quote.discountAmount > 0 && (
                <div className="flex justify-between">
                  <span className="text-mint font-medium">Discount</span>
                  <span className="text-mint font-medium">-{formatINR(quote.discountAmount)}</span>
                </div>
              )}
              <hr className="border-slate-100 my-1" />
              <div className="flex justify-between text-base font-bold">
                <span className="text-ink">Total Payable</span>
                <span className="text-ink">{formatINR(quote.totalPayable)}</span>
              </div>
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}

        <button
          onClick={handlePay}
          disabled={paying || quoting || !quote}
          className="w-full bg-brand hover:bg-brand-dark disabled:opacity-60 text-white font-bold text-lg py-4 rounded-xl mb-2"
        >
          {paying ? "Processing..." : `Pay ${quote ? formatINR(quote.totalPayable) : ""}`}
        </button>
        <button
          onClick={() => navigate(-1)}
          className="w-full text-ink-soft font-semibold text-sm py-2"
        >
          Cancel Payment
        </button>
      </div>
    </div>
  );
}
