import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Smartphone, HelpCircle } from "lucide-react";
import api from "../api/client.js";

export default function Login() {
  const navigate = useNavigate();
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleNext = async (e) => {
    e.preventDefault();
    setError("");
    const digits = mobile.replace(/\D/g, "");
    if (digits.length !== 10) {
      setError("Enter a valid 10-digit mobile number");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/auth/send-otp", { mobileNumber: `+91${digits}` });
      navigate("/otp", {
        state: { mobileNumber: `+91${digits}`, maskedNumber: data.maskedNumber, devOtp: data.devOtp },
      });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-sky/40 px-6 pt-8 pb-6 flex flex-col">
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-2xl font-extrabold text-brand-light">Health Shield</h1>
        <button className="w-10 h-10 rounded-full bg-slate-200/70 flex items-center justify-center text-ink-soft">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      <h2 className="text-3xl font-extrabold text-ink mb-6">Welcome Back</h2>

      <form onSubmit={handleNext} className="bg-white rounded-2xl shadow-card p-5">
        <label className="text-sm font-medium text-ink-soft block mb-2">Mobile Number</label>
        <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-3 mb-1 focus-within:border-brand">
          <Smartphone className="w-5 h-5 text-ink-faint" />
          <span className="text-ink-soft text-sm">+91</span>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={10}
            placeholder="Enter mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
            className="flex-1 outline-none text-ink placeholder:text-ink-faint text-base"
          />
        </div>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 bg-brand hover:bg-brand-dark disabled:opacity-60 transition-colors text-white font-semibold text-lg py-3.5 rounded-xl flex items-center justify-center gap-2"
        >
          {loading ? "Sending..." : "Next"} {!loading && <span>&rarr;</span>}
        </button>

        <hr className="mt-5 border-slate-100" />
      </form>
    </div>
  );
}
