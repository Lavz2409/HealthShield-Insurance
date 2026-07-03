import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldPlus } from "lucide-react";
import api from "../api/client.js";
import BottomNav from "../components/BottomNav.jsx";

const formatINR = (n) => `\u20B9${Number(n).toLocaleString("en-IN")}`;
const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function Policies() {
  const navigate = useNavigate();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/policies")
      .then(({ data }) => setPolicies(data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="text-ink">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-ink">My Policies</h1>
      </div>

      <div className="flex-1 px-5 pb-6 overflow-y-auto">
        {loading && <p className="text-ink-soft text-sm">Loading...</p>}
        {!loading && policies.length === 0 && (
          <div className="text-center py-16">
            <p className="text-ink-soft text-sm mb-4">You don't have any policies yet.</p>
            <button
              onClick={() => navigate("/plans")}
              className="bg-brand text-white font-semibold px-5 py-3 rounded-xl"
            >
              Explore Plans
            </button>
          </div>
        )}

        <div className="space-y-3">
          {policies.map((policy) => (
            <div key={policy._id} className="bg-white rounded-2xl shadow-card p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-full bg-brand-sky flex items-center justify-center">
                    <ShieldPlus className="w-4 h-4 text-brand" />
                  </span>
                  <div>
                    <p className="font-semibold text-ink text-sm">{policy.planName}</p>
                    <p className="text-xs text-ink-faint">{policy.policyNumber}</p>
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                    policy.status === "active"
                      ? "bg-mint-soft text-mint"
                      : "bg-amber-50 text-amber-600"
                  }`}
                >
                  {policy.status}
                </span>
              </div>
              <div className="flex justify-between mb-3 text-sm">
                <div>
                  <p className="text-ink-faint text-xs">Coverage</p>
                  <p className="font-semibold text-ink">{formatINR(policy.coverageAmount)}</p>
                </div>
                <div className="text-right">
                  <p className="text-ink-faint text-xs">Valid Until</p>
                  <p className="font-semibold text-ink">{formatDate(policy.validUntil)}</p>
                </div>
              </div>
              <button
                onClick={() => navigate(`/payment/${policy._id}`)}
                className="w-full bg-brand text-white font-semibold text-sm py-3 rounded-xl"
              >
                {policy.status === "active" ? "Manage Policy" : "Complete Payment"}
              </button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
