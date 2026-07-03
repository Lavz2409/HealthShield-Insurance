import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CheckCircle2, Download, Eye, ShieldCheck } from "lucide-react";
import api from "../api/client.js";

const formatINR = (n) => `\u20B9${Number(n).toLocaleString("en-IN")}`;
const formatDateTime = (d) =>
  new Date(d).toLocaleString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

export default function PaymentSuccess() {
  const { transactionId } = useParams();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/payments/${transactionId}`)
      .then(({ data }) => setPayment(data))
      .catch((err) => setError(err.response?.data?.message || "Could not load receipt"));
  }, [transactionId]);

  if (!payment) {
    return (
      <div className="min-h-screen flex items-center justify-center text-ink-soft text-sm">
        {error || "Loading receipt..."}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-6 pt-14 pb-8">
      <div className="w-24 h-24 rounded-full bg-mint-soft flex items-center justify-center mb-6">
        <CheckCircle2 className="w-14 h-14 text-mint" strokeWidth={1.5} />
      </div>

      <h2 className="text-2xl font-extrabold text-ink mb-2">Payment Successful!</h2>
      <p className="text-ink-soft text-center text-sm mb-6 max-w-xs">
        Your health insurance premium has been received. Your policy status is now active.
      </p>

      <div className="w-full bg-white rounded-2xl shadow-card p-5 mb-4">
        <div className="flex justify-between items-center mb-4">
          <span className="text-ink-soft text-sm">Amount Paid</span>
          <span className="text-mint font-extrabold text-xl">{formatINR(payment.totalPayable)}</span>
        </div>
        <hr className="border-slate-100 mb-4" />
        <div className="grid grid-cols-2 gap-y-3 text-sm">
          <div>
            <p className="text-ink-faint text-xs">TRANSACTION ID</p>
            <p className="font-semibold text-ink">{payment.transactionId}</p>
          </div>
          <div className="text-right">
            <p className="text-ink-faint text-xs">POLICY NUMBER</p>
            <p className="font-semibold text-ink">{payment.policy?.policyNumber}</p>
          </div>
          <div>
            <p className="text-ink-faint text-xs">METHOD</p>
            <p className="font-semibold text-ink">{payment.method}</p>
          </div>
          <div className="text-right">
            <p className="text-ink-faint text-xs">DATE &amp; TIME</p>
            <p className="font-semibold text-ink">{formatDateTime(payment.createdAt)}</p>
          </div>
        </div>
      </div>

      <div className="w-full bg-brand-sky/60 rounded-xl p-4 flex gap-3 mb-6">
        <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-ink">Instant Protection Enabled</p>
          <p className="text-xs text-ink-soft mt-0.5">
            You can now access digital cashless health services at 5000+ hospitals.
          </p>
        </div>
      </div>

      <button className="w-full bg-brand text-white font-semibold py-3.5 rounded-xl mb-3 flex items-center justify-center gap-2">
        <Download className="w-4 h-4" /> Download Receipt
      </button>
      <button className="w-full border border-slate-200 text-ink font-semibold py-3.5 rounded-xl mb-4 flex items-center justify-center gap-2">
        <Eye className="w-4 h-4" /> View Policy
      </button>

      <button onClick={() => navigate("/home")} className="text-brand font-semibold text-sm">
        Back to Home
      </button>
    </div>
  );
}
