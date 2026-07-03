import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, LogOut, User as UserIcon, Phone, MapPin, Calendar } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import BottomNav from "../components/BottomNav.jsx";

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="text-ink">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-ink">Profile</h1>
      </div>

      <div className="flex-1 px-5 pb-6 overflow-y-auto">
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-brand-sky flex items-center justify-center text-brand font-bold text-2xl mb-3">
            {(user?.fullName || "?")[0]?.toUpperCase()}
          </div>
          <p className="font-bold text-ink text-lg">{user?.fullName}</p>
          <p className="text-ink-soft text-sm">{user?.mobileNumber}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-card divide-y divide-slate-100 mb-6">
          <ProfileRow icon={<UserIcon className="w-4 h-4" />} label="Full Name" value={user?.fullName || "-"} />
          <ProfileRow icon={<Phone className="w-4 h-4" />} label="Mobile Number" value={user?.mobileNumber || "-"} />
          <ProfileRow
            icon={<Calendar className="w-4 h-4" />}
            label="Date of Birth"
            value={user?.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString("en-GB") : "-"}
          />
          <ProfileRow icon={<MapPin className="w-4 h-4" />} label="Location" value={user?.location || "-"} />
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 text-red-500 font-semibold border border-red-100 bg-red-50 py-3.5 rounded-xl"
        >
          <LogOut className="w-4 h-4" /> Log Out
        </button>
      </div>

      <BottomNav />
    </div>
  );
}

function ProfileRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <span className="w-9 h-9 rounded-full bg-brand-sky flex items-center justify-center text-brand">
        {icon}
      </span>
      <div>
        <p className="text-xs text-ink-faint">{label}</p>
        <p className="text-sm font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}
