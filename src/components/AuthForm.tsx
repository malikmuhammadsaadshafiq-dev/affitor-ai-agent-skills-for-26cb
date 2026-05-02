"use client";

import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";

type Mode = "login" | "signup";

interface AuthFormProps {
  defaultMode?: Mode;
}

export default function AuthForm({ defaultMode = "login" }: AuthFormProps) {
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ email: "", password: "", name: "" });

  function validate() {
    const errs: Record<string, string> = {};
    if (!form.email) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 8) errs.password = "Minimum 8 characters";
    if (mode === "signup" && !form.name) errs.name = "Your name is required";
    return errs;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setLoading(false);
  }

  function handleChange(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
    };
  }

  const inputBase =
    "w-full px-3 py-2.5 rounded-xl bg-zinc-900 border text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-all duration-150 focus:ring-1";

  return (
    <div className="w-full max-w-sm">
      <div className="flex rounded-xl bg-zinc-900 border border-zinc-800 p-1 mb-8">
        {(["login", "signup"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150 capitalize ${
              mode === m
                ? "bg-zinc-700 text-zinc-50"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            {m === "login" ? "Log in" : "Sign up"}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === "signup" && (
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-zinc-400">Full name</label>
            <input
              type="text"
              placeholder="Mara Lindfors"
              value={form.name}
              onChange={handleChange("name")}
              className={`${inputBase} ${errors.name ? "border-rose-500/60 focus:ring-rose-500/30" : "border-zinc-800 focus:border-blue-500/50 focus:ring-blue-500/20"}`}
            />
            {errors.name && <p className="text-xs text-rose-400">{errors.name}</p>}
          </div>
        )}

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-zinc-400">Email address</label>
          <input
            type="email"
            placeholder="mara@company.com"
            value={form.email}
            onChange={handleChange("email")}
            className={`${inputBase} ${errors.email ? "border-rose-500/60 focus:ring-rose-500/30" : "border-zinc-800 focus:border-blue-500/50 focus:ring-blue-500/20"}`}
          />
          {errors.email && <p className="text-xs text-rose-400">{errors.email}</p>}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-zinc-400">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
              value={form.password}
              onChange={handleChange("password")}
              className={`${inputBase} pr-10 ${errors.password ? "border-rose-500/60 focus:ring-rose-500/30" : "border-zinc-800 focus:border-blue-500/50 focus:ring-blue-500/20"}`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              {showPassword ? <EyeOff size={15} strokeWidth={1.5} /> : <Eye size={15} strokeWidth={1.5} />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-rose-400">{errors.password}</p>}
          {mode === "login" && (
            <div className="text-right">
              <a href="/forgot-password" className="text-xs text-zinc-600 hover:text-blue-400 transition-colors">
                Forgot password?
              </a>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-sm font-medium text-white transition-all duration-150 active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
        >
          {loading && <Loader2 size={14} strokeWidth={2} className="animate-spin" />}
          {mode === "login" ? "Log in to Affitor" : "Create free account"}
        </button>
      </form>

      <p className="text-center text-xs text-zinc-600 mt-6">
        By continuing you agree to our{" "}
        <a href="/terms" className="text-zinc-500 hover:text-zinc-300 transition-colors">Terms</a>
        {" "}and{" "}
        <a href="/privacy" className="text-zinc-500 hover:text-zinc-300 transition-colors">Privacy Policy</a>.
      </p>
    </div>
  );
}
