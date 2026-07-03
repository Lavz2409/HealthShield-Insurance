import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Home, ShieldCheck, FileText, Bell, User } from "lucide-react";

const items = [
  { key: "home", label: "Home", icon: Home, path: "/home" },
  { key: "policies", label: "Policies", icon: ShieldCheck, path: "/policies" },
  { key: "claims", label: "Claims", icon: FileText, path: "/claims" },
  { key: "alerts", label: "Alerts", icon: Bell, path: "/home" },
  { key: "profile", label: "Profile", icon: User, path: "/profile" },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-2 pt-2 pb-3 flex justify-between">
      {items.map(({ key, label, icon: Icon, path }) => {
        const active = location.pathname === path;
        return (
          <button
            key={key}
            onClick={() => navigate(path)}
            className="flex-1 flex flex-col items-center gap-1"
          >
            <Icon className={`w-5 h-5 ${active ? "text-brand" : "text-ink-faint"}`} />
            <span className={`text-[11px] ${active ? "text-brand font-semibold" : "text-ink-faint"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
