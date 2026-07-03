import React, { useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck, ShieldPlus } from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Otp() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const mobileNumber = location.state?.mobileNumber;
  const maskedNumber = location.state?.maskedNumber || "+91 XXXXX XXXXX";
  const devOtp = location.state?.devOtp;

  const [digits, setDigits] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const inputsRef = useRef([]);

  if (!mobileNumber) {
    navigate("/login", { replace: true });
    return null;
  }

  const handleChange = (index, value) => {
    const val = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = val;
    setDigits(next);
    if (val && index < 3) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const verify = async (code) => {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/verify-otp", { mobileNumber, code });
      login(data.token, data.user);
      navigate(data.isNewUser ? "/create-account" : "/home", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Invalid code, please try again");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length !== 4) {
      setError("Enter the 4-digit code");
      return;
    }
    verify(code);
  };

  const handleResend = async () => {
    setResending(true);
    setError("");
    try {
      await api.post("/auth/resend-otp", { mobileNumber });
      setDigits(["", "", "", ""]);
      inputsRef.current[0]?.focus();
    } catch (err) {
      setError(err.response?.data?.message || "Could not resend code");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-sky/30 flex flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-4">
        <button onClick={() => navigate(-1)} className="text-ink">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <ShieldPlus className="w-5 h-5 text-brand" />
        <h1 className="text-lg font-bold text-ink">Health Shield</h1>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="bg-white rounded-2xl shadow-card p-6 w-full max-w-sm">
          <h2 className="text-2xl font-extrabold text-ink text-center mb-2">Verify Phone</h2>
          <p className="text-ink-soft text-center text-sm mb-1">
            Enter the 4-digit code sent to your mobile number
          </p>
          <p className="text-ink font-semibold text-center mb-6">{maskedNumber}</p>

          {devOtp && (
            <p className="text-center text-xs text-mint mb-4">
              Demo mode &mdash; your code is <span className="font-bold">{devOtp}</span>
            </p>
          )}

          <form onSubmit={handleVerify}>
            <div className="flex justify-center gap-3 mb-2">
              {digits.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => (inputsRef.current[i] = el)}
                  value={d}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  inputMode="numeric"
                  maxLength={1}
                  className="otp-input w-14 h-14 text-center text-xl font-bold border border-slate-200 rounded-xl focus:border-brand focus:ring-2 focus:ring-brand/20 outline-none"
                />
              ))}
            </div>
            {error && <p className="text-red-500 text-sm text-center mb-2">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-brand hover:bg-brand-dark disabled:opacity-60 text-white font-semibold text-lg py-3.5 rounded-xl flex items-center justify-center gap-2"
            >
              {loading ? "Verifying..." : "Verify & Proceed"} {!loading && <span>&rarr;</span>}
            </button>
          </form>

          <button
            onClick={handleResend}
            disabled={resending}
            className="w-full text-center text-brand font-semibold text-sm mt-5 disabled:opacity-60"
          >
            {resending ? "Resending..." : "Resend Code"}
          </button>

          <div className="mt-6 bg-brand-sky/60 rounded-xl p-4 flex gap-3">
            <ShieldCheck className="w-5 h-5 text-mint shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-ink">Secure Verification</p>
              <p className="text-xs text-ink-soft mt-0.5">
                This extra layer of security helps protect your private health information and
                medical records.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
