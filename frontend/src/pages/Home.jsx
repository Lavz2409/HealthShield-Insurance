import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bell,
  Search,
  ShieldPlus,
  RefreshCcw,
  FileEdit,
  Crosshair,
  Download,
  ArrowRight,
} from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import BottomNav from "../components/BottomNav.jsx";

const formatINR = (n) => `\u20B9${Number(n).toLocaleString("en-IN")}`;
const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [policies, setPolicies] = useState([]);
  const [plans, setPlans] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [policiesRes, plansRes] = await Promise.all([
          api.get("/policies"),
          api.get("/plans"),
        ]);
        setPolicies(policiesRes.data);
        setPlans(plansRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const activePolicy = policies.find((p) => p.status === "active") || policies[0];
  const featuredPlans = plans.slice(0, 4);
  const firstName = (user?.fullName || "there").split(" ")[0];

  const quickActions = [
    {
      label: "Buy Insurance",
      icon: ShieldPlus,
      bg: "bg-brand",
      onClick: () => navigate("/plans"),
    },
    {
      label: "Renew Policy",
      icon: RefreshCcw,
      bg: "bg-mint",
      onClick: () =>
        activePolicy
          ? navigate(`/payment/${activePolicy._id}`)
          : navigate("/plans"),
    },
    {
      label: "File a Claim",
      icon: FileEdit,
      bg: "bg-amber-600",
      onClick: () => navigate("/claims"),
    },
    {
      label: "Track Claim",
      icon: Crosshair,
      bg: "bg-slate-400",
      onClick: () => navigate("/claims"),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex-1 px-5 pt-6 pb-4 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-brand-sky flex items-center justify-center text-brand font-bold">
              {firstName[0]?.toUpperCase()}
            </div>
            <div>
              <p className="text-xs text-ink-soft">Good Morning, Hi,</p>
              <p className="font-bold text-ink">
                {user?.fullName || "there"} <span>👋</span>
              </p>
            </div>
          </div>
          <button className="text-ink-soft">
            <Bell className="w-5 h-5" />
          </button>
        </div>

        <h2 className="text-lg font-bold text-ink mb-3">How can we help you today?</h2>

        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-3 mb-5">
          <Search className="w-4 h-4 text-ink-faint" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search policies or file claims..."
            className="flex-1 outline-none text-sm text-ink placeholder:text-ink-faint"
          />
        </div>

        {/* Quick actions */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {quickActions.map(({ label, icon: Icon, bg, onClick }) => (
            <button key={label} onClick={onClick} className="flex flex-col items-center gap-1.5">
              <span className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </span>
              <span className="text-[11px] text-ink-soft text-center leading-tight">{label}</span>
            </button>
          ))}
        </div>

        {/* My Policies */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-ink">My Policies</h3>
          <button onClick={() => navigate("/policies")} className="text-brand text-sm font-semibold">
            View All
          </button>
        </div>

        {loading ? (
          <div className="h-40 rounded-2xl bg-slate-100 animate-pulse mb-6" />
        ) : activePolicy ? (
          <div className="bg-white rounded-2xl shadow-card p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-brand-sky flex items-center justify-center">
                  <ShieldPlus className="w-4 h-4 text-brand" />
                </span>
                <div>
                  <p className="font-semibold text-ink text-sm">{activePolicy.planName}</p>
                  <p className="text-xs text-ink-faint">{activePolicy.policyNumber}</p>
                </div>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  activePolicy.status === "active"
                    ? "bg-mint-soft text-mint"
                    : "bg-amber-50 text-amber-600"
                }`}
              >
                &bull; {activePolicy.status === "active" ? "Active" : "Pending"}
              </span>
            </div>

            <div className="flex justify-between mb-4">
              <div>
                <p className="text-xs text-ink-faint">Total Coverage</p>
                <p className="font-bold text-ink">{formatINR(activePolicy.coverageAmount)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-ink-faint">Valid Until</p>
                <p className="font-bold text-ink">{formatDate(activePolicy.validUntil)}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(`/payment/${activePolicy._id}`)}
                className="flex-1 bg-brand text-white font-semibold text-sm py-3 rounded-xl"
              >
                Manage Policy
              </button>
              <button className="w-11 h-11 border border-slate-200 rounded-xl flex items-center justify-center text-ink-soft">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/plans")}
            className="w-full bg-white rounded-2xl shadow-card p-6 text-center mb-6 text-ink-soft text-sm"
          >
            No policies yet &mdash; tap to explore plans
          </button>
        )}

        {/* Featured Plans */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-ink">Featured Plans</h3>
          <button onClick={() => navigate("/plans")} className="text-brand text-sm font-semibold">
            Explore Plans
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
          {!loading && featuredPlans.length === 0 && (
            <p className="text-ink-faint text-sm px-1">
              No plans to show yet &mdash; run <code className="bg-slate-100 px-1 rounded">npm run seed</code> in the backend.
            </p>
          )}
          {featuredPlans.map((plan) => (
            <button
              key={plan._id}
              onClick={() => navigate(`/plans/${plan._id}`)}
              className="min-w-[190px] bg-white rounded-2xl shadow-card overflow-hidden text-left shrink-0"
            >
              <div className="h-24 bg-gradient-to-br from-brand-sky to-mint-soft" />
              <div className="p-3">
                <p className="font-semibold text-ink text-sm mb-1">{plan.name}</p>
                <p className="text-xs text-ink-faint mb-2 line-clamp-2">{plan.description}</p>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-ink-faint">
                    Starting at
                    <br />
                    <span className="text-brand font-bold text-sm">
                      &#8377;{plan.monthlyPremium}/mo
                    </span>
                  </p>
                  <span className="w-8 h-8 rounded-full bg-brand-sky flex items-center justify-center">
                    <ArrowRight className="w-4 h-4 text-brand" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Did you know */}
        <div className="bg-brand rounded-2xl p-4 text-white mb-4">
          <p className="font-bold mb-1">Did you know?</p>
          <p className="text-sm text-white/90 mb-3">
            You can save up to 15% on premiums by completing your annual health check-up before
            October.
          </p>
          <button className="bg-white text-brand font-semibold text-sm px-4 py-2 rounded-full">
            Book Now
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
