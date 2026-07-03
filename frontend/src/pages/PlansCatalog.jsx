import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import api from "../api/client.js";

export default function PlansCatalog() {
  const navigate = useNavigate();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/plans")
      .then(({ data }) => setPlans(data))
      .catch((err) => setError(err.response?.data?.message || "Could not load plans"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="text-ink">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-ink">Explore Plans</h1>
      </div>

      <div className="flex-1 px-5 pb-6 overflow-y-auto space-y-3">
        {loading && <p className="text-ink-soft text-sm">Loading...</p>}

        {!loading && error && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {!loading && !error && plans.length === 0 && (
          <div className="bg-white rounded-2xl shadow-card p-6 text-center text-sm text-ink-soft">
            No plans available yet. If you're running this locally, make sure you've run{" "}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-ink">npm run seed</code> in
            the backend folder.
          </div>
        )}

        {plans.map((plan) => (
          <button
            key={plan._id}
            onClick={() => navigate(`/plans/${plan._id}`)}
            className="w-full bg-white rounded-2xl shadow-card overflow-hidden text-left flex"
          >
            <div className="w-24 shrink-0 bg-gradient-to-br from-brand-sky to-mint-soft" />
            <div className="p-4 flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="font-bold text-ink text-sm">{plan.name}</p>
                {plan.tag && (
                  <span className="text-[10px] font-semibold bg-mint-soft text-mint px-2 py-0.5 rounded-full">
                    {plan.tag}
                  </span>
                )}
              </div>
              <p className="text-xs text-ink-faint line-clamp-2 mb-2">{plan.description}</p>
              <div className="flex items-center justify-between">
                <p className="text-brand font-bold text-sm">&#8377;{plan.monthlyPremium}/mo</p>
                <ArrowRight className="w-4 h-4 text-brand" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
