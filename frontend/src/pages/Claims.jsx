import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import BottomNav from "../components/BottomNav.jsx";

export default function Claims() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="text-ink">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-bold text-ink">Claims</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-16 h-16 rounded-full bg-brand-sky flex items-center justify-center mb-4">
          <FileText className="w-7 h-7 text-brand" />
        </div>
        <p className="font-semibold text-ink mb-1">No claims filed yet</p>
        <p className="text-ink-soft text-sm">
          When you file a claim against one of your policies, you'll be able to track its status
          here.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
