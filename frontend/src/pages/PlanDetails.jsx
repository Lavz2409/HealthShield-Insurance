import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Share2,
  Heart,
  ShieldCheck,
  Wallet,
  Hourglass,
  CheckCircle2,
  Plus,
  ChevronRight,
} from "lucide-react";
import api from "../api/client.js";

export default function PlanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [liked, setLiked] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get(`/plans/${id}`)
      .then(({ data }) => setPlan(data))
      .catch((err) => setError(err.response?.data?.message || "Could not load plan"));
  }, [id]);

  const handleBuyNow = async () => {
    setCreating(true);
    setError("");
    try {
      const { data } = await api.post("/policies", { planId: id, policyTermYears: 1 });
      navigate(`/payment/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Could not start purchase");
    } finally {
      setCreating(false);
    }
  };

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center text-ink-soft text-sm">
        {error || "Loading plan..."}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex items-center justify-between px-5 pt-6 pb-3">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-ink font-medium">
          <ArrowLeft className="w-5 h-5" /> Details
        </button>
        <div className="flex items-center gap-3">
          <Share2 className="w-5 h-5 text-ink-soft" />
          <button onClick={() => setLiked((v) => !v)}>
            <Heart className={`w-5 h-5 ${liked ? "text-red-500 fill-red-500" : "text-ink-soft"}`} />
          </button>
        </div>
      </div>

      <div className="flex-1 px-5 pb-28 overflow-y-auto">
        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden mb-4 h-48 bg-gradient-to-br from-ink to-slate-700">
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            {plan.tag && (
              <span className="inline-block bg-mint text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                {plan.tag}
              </span>
            )}
            <p className="text-white text-xl font-extrabold">{plan.name}</p>
          </div>
        </div>

        {/* Stat boxes */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          <StatBox icon={<ShieldCheck className="w-5 h-5 text-brand" />} label="Coverage" value={`\u20B9${(plan.coverageAmount / 100000).toFixed(0)} Lakhs`} />
          <StatBox icon={<Wallet className="w-5 h-5 text-brand" />} label="Premium" value={`\u20B9${plan.monthlyPremium}/mo`} />
        </div>
        <StatBox
          full
          icon={<Hourglass className="w-5 h-5 text-brand" />}
          label="Waiting Period"
          value={`${plan.waitingPeriodDays} Days`}
        />

        {/* Description */}
        <div className="bg-white rounded-2xl shadow-card p-4 mt-4 mb-4">
          <p className="text-brand text-sm font-semibold mb-2">Description</p>
          <p className="text-ink-soft text-sm leading-relaxed">{plan.description}</p>
        </div>

        {/* Benefits */}
        <p className="text-brand text-sm font-semibold mb-2">Plan Benefits</p>
        <div className="space-y-2.5 mb-4">
          {plan.benefits.map((benefit) => (
            <div key={benefit} className="bg-white rounded-xl shadow-card px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-mint shrink-0" />
              <span className="text-ink text-sm">{benefit}</span>
            </div>
          ))}
        </div>

        <button className="w-full bg-brand-sky rounded-xl px-4 py-3 flex items-center gap-3 text-left">
          <span className="w-9 h-9 rounded-lg bg-white flex items-center justify-center">
            <Plus className="w-4 h-4 text-brand" />
          </span>
          <span className="flex-1">
            <p className="text-sm font-semibold text-ink">
              {plan.networkHospitals.toLocaleString("en-IN")}+ Network Hospitals
            </p>
            <p className="text-xs text-ink-soft">Find the nearest cashless facility</p>
          </span>
          <ChevronRight className="w-4 h-4 text-ink-soft" />
        </button>

        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}
      </div>

      {/* Sticky footer */}
      <div className="sticky bottom-0 bg-white border-t border-slate-100 px-5 py-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-ink-faint">Monthly Premium</p>
          <p className="text-2xl font-extrabold text-ink">
            &#8377;{plan.monthlyPremium}
            <span className="text-sm font-medium text-ink-faint">/month</span>
          </p>
        </div>
        <button
          onClick={handleBuyNow}
          disabled={creating}
          className="bg-brand hover:bg-brand-dark disabled:opacity-60 text-white font-semibold px-6 py-3.5 rounded-xl flex items-center gap-2"
        >
          {creating ? "Please wait..." : "Buy Now"} {!creating && <span>&rarr;</span>}
        </button>
      </div>
    </div>
  );
}

function StatBox({ icon, label, value, full }) {
  return (
    <div className={`bg-white rounded-xl shadow-card p-3 flex flex-col items-center text-center ${full ? "" : ""}`}>
      {icon}
      <p className="text-xs text-ink-faint mt-1">{label}</p>
      <p className="font-bold text-ink text-sm">{value}</p>
    </div>
  );
}
