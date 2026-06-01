import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, ArrowRight } from 'lucide-react';
import { API_URL } from '../config';

function Signup() {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/users/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data?.message || "Register failed");

      // Redirect to login page on successful signup
      navigate("/login");
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md w-full mx-auto px-6 py-12">
      <div className="bg-white dark:bg-gray-800/10 border border-gray-150/60 dark:border-gray-800/40 p-8 rounded-3xl shadow-xl shadow-indigo-500/5 dark:shadow-black/20 backdrop-blur-md">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-black text-gray-900 dark:text-white tracking-tight mb-2">
            Create Account
          </h2>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Sign up to start saving and managing your favorites
          </p>
        </div>

        {err && (
          <div className="mb-5 p-3.5 text-xs font-semibold text-rose-500 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-950/30 rounded-xl text-center">
            {err}
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-5">
          {/* Name input */}
          <div className="relative">
            <User size={16} className="absolute left-4 top-3.5 text-gray-400 dark:text-gray-500" />
            <input
              className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
              placeholder="Your full name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((s) => ({ ...s, name: e.target.value }))}
            />
          </div>

          {/* Email input */}
          <div className="relative">
            <Mail size={16} className="absolute left-4 top-3.5 text-gray-400 dark:text-gray-500" />
            <input
              className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
              placeholder="Email address"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm((s) => ({ ...s, email: e.target.value }))}
            />
          </div>

          {/* Password input */}
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-3.5 text-gray-400 dark:text-gray-500" />
            <input
              className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/40 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all font-medium"
              placeholder="Password"
              name="password"
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
            />
          </div>

          {/* Submit Trigger */}
          <button
            disabled={loading}
            type="submit"
            className="w-full py-3.5 mt-2 flex items-center justify-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-700 hover:to-indigo-600 rounded-xl shadow-lg shadow-indigo-500/15 disabled:from-gray-300 disabled:to-gray-300 dark:disabled:from-gray-800 dark:disabled:to-gray-800 transition-all border-none"
          >
            <UserPlus size={16} />
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="h-[1px] w-full bg-gray-100 dark:bg-gray-800/40 my-6" />

        {/* Navigation bottom toggle */}
        <p className="text-center text-xs font-semibold text-gray-500 dark:text-gray-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold inline-flex items-center gap-0.5"
          >
            Login <ArrowRight size={12} />
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;