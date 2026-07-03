import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Phone, Calendar, Users, MapPin } from "lucide-react";
import api from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function CreateAccount() {
  const navigate = useNavigate();
  const { user, updateUser } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    dateOfBirth: "",
    gender: "",
    location: "",
    agreedToTerms: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.fullName.trim()) return setError("Please enter your full name");
    if (!form.agreedToTerms) return setError("Please agree to the Terms of Service and Privacy Policy");

    setLoading(true);
    try {
      const { data } = await api.put("/users/me", form);
      updateUser(data.user);
      navigate("/home", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="bg-white rounded-2xl shadow-card p-6">
        <h2 className="text-2xl font-extrabold text-ink mb-6">Create Your Account</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Field icon={<User className="w-5 h-5 text-ink-faint" />} label="Full Name">
            <input
              placeholder="Name"
              value={form.fullName}
              onChange={(e) => update("fullName", e.target.value)}
              className="flex-1 outline-none text-ink placeholder:text-ink-faint bg-transparent"
            />
          </Field>

          <Field icon={<Phone className="w-5 h-5 text-ink-faint" />} label="Mobile Number">
            <span className="text-ink">{user?.mobileNumber || "+91 000 000 0000"}</span>
          </Field>

          <Field icon={<Calendar className="w-5 h-5 text-ink-faint" />} label="Date of Birth">
            <input
              type="date"
              value={form.dateOfBirth}
              onChange={(e) => update("dateOfBirth", e.target.value)}
              className="flex-1 outline-none text-ink bg-transparent"
            />
          </Field>

          <Field icon={<Users className="w-5 h-5 text-ink-faint" />} label="Gender">
            <select
              value={form.gender}
              onChange={(e) => update("gender", e.target.value)}
              className="flex-1 outline-none text-ink bg-transparent"
            >
              <option value="">Select Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </Field>

          <Field icon={<MapPin className="w-5 h-5 text-ink-faint" />} label="Location">
            <input
              placeholder="Enter your city"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className="flex-1 outline-none text-ink placeholder:text-ink-faint bg-transparent"
            />
          </Field>

          <label className="flex items-start gap-2 text-sm text-ink-soft pt-1">
            <input
              type="checkbox"
              checked={form.agreedToTerms}
              onChange={(e) => update("agreedToTerms", e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-brand"
            />
            <span>
              I agree to the <span className="text-brand font-medium">Terms of Service</span> and{" "}
              <span className="text-brand font-medium">Privacy Policy</span>.
            </span>
          </label>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand hover:bg-brand-dark disabled:opacity-60 text-white font-semibold text-lg py-3.5 rounded-xl flex items-center justify-center gap-2"
          >
            {loading ? "Creating..." : "Submit"} {!loading && <span>&rarr;</span>}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ icon, label, children }) {
  return (
    <div>
      <label className="text-sm font-medium text-ink-soft block mb-1.5">{label}</label>
      <div className="flex items-center gap-2 border border-slate-200 rounded-xl px-3 py-3 focus-within:border-brand">
        {icon}
        {children}
      </div>
    </div>
  );
}
