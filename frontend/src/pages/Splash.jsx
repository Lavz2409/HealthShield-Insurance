import React from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, HeartHandshake } from "lucide-react";

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-brand-sky via-white to-mint-soft px-6 pt-8 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-extrabold text-brand-light">Health Shield</h1>
        <div className="w-10 h-10 rounded-full bg-brand-sky flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-brand" />
        </div>
      </div>

      {/* Illustration card */}
      <div className="bg-white rounded-3xl shadow-card p-6 flex items-center justify-center mb-6">
        <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-brand-sky to-mint-soft flex flex-col items-center justify-center gap-3">
          <div className="w-24 h-24 rounded-full bg-white shadow-card flex items-center justify-center">
            <HeartHandshake className="w-12 h-12 text-brand" strokeWidth={1.5} />
          </div>
          <p className="text-ink-soft text-sm font-medium">A family, protected together</p>
        </div>
      </div>

      {/* Trust badge */}
      <div className="self-start mb-4">
        <span className="inline-flex items-center gap-1.5 bg-mint-soft text-mint text-sm font-semibold px-3 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4" />
          Trusted by 2M+ members
        </span>
      </div>

      {/* Headline */}
      <h2 className="text-3xl font-extrabold text-ink leading-tight mb-6">
        Protect Your Health,
        <br />
        Secure Your Future
      </h2>

      {/* CTA */}
      <button
        onClick={() => navigate("/login")}
        className="w-full bg-brand hover:bg-brand-dark transition-colors text-white font-semibold text-lg py-4 rounded-2xl shadow-floating mb-6"
      >
        Get Started
      </button>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mt-auto">
        <StatCard value="98%" label="Claim Approval" color="text-brand" />
        <StatCard value="Instant" label="Policy Issuance" color="text-mint" />
        <StatCard value="24/7" label="Expert Care" color="text-amber-600" />
      </div>
    </div>
  );
}

function StatCard({ value, label, color }) {
  return (
    <div className="bg-white rounded-xl shadow-card px-2 py-3 text-center">
      <p className={`font-bold text-base ${color}`}>{value}</p>
      <p className="text-ink-faint text-xs mt-0.5 leading-tight">{label}</p>
    </div>
  );
}
