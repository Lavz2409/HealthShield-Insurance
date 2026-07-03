import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { X, AlertTriangle, Info, CreditCard, Headset } from "lucide-react";

export default function PaymentFailed() {
  const navigate = useNavigate();
  const location = useLocation();

  const reason = location.state?.reason || "Transaction declined by your bank.";
  const policyId = location.state?.policyId;

  return (
    <div className="min-h-screen bg-white flex flex-col px-6 pt-6 pb-8">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-xl font-extrabold text-brand-light">Health Shield</h1>
        <button onClick={() => navigate("/home")} className="text-ink-soft">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center px-2">
        <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center mb-6">
          <AlertTriangle className="w-12 h-12 text-red-500" strokeWidth={1.5} />
        </div>

        <h2 className="text-2xl font-extrabold text-ink mb-2 text-center">Payment Failed</h2>
        <p className="text-ink-soft text-center text-sm mb-1">
          We couldn't process your payment.
        </p>
        <p className="text-red-500 font-semibold text-center text-sm mb-6">Reason: {reason}</p>

        <div className="w-full bg-brand-sky/50 rounded-xl p-4 flex gap-3 mb-8">
          <Info className="w-5 h-5 text-brand shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-ink">What happened?</p>
            <p className="text-xs text-ink-soft mt-0.5 leading-relaxed">
              Banks sometimes block transactions for security or insufficient funds. Your policy
              status remains active for the next 24 hours while you resolve this.
            </p>
          </div>
        </div>

        <button
          onClick={() => (policyId ? navigate(`/payment/${policyId}`) : navigate("/home"))}
          className="w-full bg-brand text-white font-bold text-lg py-4 rounded-xl mb-5"
        >
          Try Again
        </button>

        <button
          onClick={() => (policyId ? navigate(`/payment/${policyId}`) : navigate("/home"))}
          className="flex items-center gap-2 text-brand font-semibold text-sm mb-4"
        >
          <CreditCard className="w-4 h-4" /> Choose Another Payment Method
        </button>

        <button className="flex items-center gap-2 text-ink-soft font-medium text-sm">
          <Headset className="w-4 h-4" /> Contact Support
        </button>
      </div>
    </div>
  );
}
