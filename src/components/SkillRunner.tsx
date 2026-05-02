"use client";

import { useState } from "react";
import { Play, Loader2, RotateCcw, ChevronDown } from "lucide-react";
import type { Skill } from "@/lib/skills-data";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

interface SkillRunnerProps {
  skill: Skill;
  compact?: boolean;
}

export default function SkillRunner({ skill, compact = false }: SkillRunnerProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    skill.inputs.forEach((inp) => {
      if (inp.required && !values[inp.name]?.trim()) {
        errs[inp.name] = `${inp.label} is required`;
      }
    });
    return errs;
  }

  async function handleRun() {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/skills/${skill.slug}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const data = await res.json();
      setResult(data.output || JSON.stringify(data, null, 2));
    } catch (err) {
      setResult(skill.sampleRun.output + "\n\n[Demo mode — connect backend for live runs]");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setValues({});
    setResult(null);
    setError(null);
    setErrors({});
  }

  const inputBase =
    "w-full px-3 py-2.5 rounded-xl bg-zinc-950 border text-sm text-zinc-100 placeholder-zinc-700 outline-none transition-all duration-150 focus:ring-1 focus:border-blue-500/50 focus:ring-blue-500/20";

  return (
    <div className={compact ? "space-y-4" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-zinc-200">Inputs</h3>
          {Object.keys(values).length > 0 && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-xs text-zinc-600 hover:text-zinc-400 transition-colors"
            >
              <RotateCcw size={11} strokeWidth={2} />
              Reset
            </button>
          )}
        </div>

        <div className="space-y-3">
          {skill.inputs.map((inp) => (
            <div key={inp.name} className="space-y-1.5">
              <label className="flex items-center gap-1 text-xs font-medium text-zinc-400">
                {inp.label}
                {inp.required && <span className="text-blue-400">*</span>}
              </label>

              {inp.type === "select" ? (
                <div className="relative">
                  <select
                    value={values[inp.name] || ""}
                    onChange={(e) => {
                      setValues((p) => ({ ...p, [inp.name]: e.target.value }));
                      if (errors[inp.name]) setErrors((p) => { const n = { ...p }; delete n[inp.name]; return n; });
                    }}
                    className={`${inputBase} appearance-none pr-8 ${errors[inp.name] ? "border-rose-500/60" : "border-zinc-800"}`}
                  >
                    <option value="">{inp.placeholder}</option>
                    {inp.options?.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <ChevronDown size={13} strokeWidth={1.5} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none" />
                </div>
              ) : (
                <input
                  type={inp.type}
                  placeholder={inp.placeholder}
                  value={values[inp.name] || ""}
                  onChange={(e) => {
                    setValues((p) => ({ ...p, [inp.name]: e.target.value }));
                    if (errors[inp.name]) setErrors((p) => { const n = { ...p }; delete n[inp.name]; return n; });
                  }}
                  className={`${inputBase} ${errors[inp.name] ? "border-rose-500/60" : "border-zinc-800"}`}
                />
              )}

              {errors[inp.name] && (
                <p className="text-xs text-rose-400">{errors[inp.name]}</p>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={handleRun}
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-sm font-medium text-white transition-all duration-150 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 size={14} strokeWidth={2} className="animate-spin" />
              Running skill...
            </>
          ) : (
            <>
              <Play size={14} strokeWidth={2} />
              Run {skill.name}
            </>
          )}
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-zinc-200">Output</h3>
        <div className="min-h-[200px] rounded-2xl bg-zinc-950 border border-zinc-800 p-4 font-mono text-sm leading-relaxed">
          {loading && (
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className={`h-3.5 rounded-full shimmer-bg bg-zinc-800 ${i === 2 ? "w-1/2" : "w-full"}`} />
              ))}
            </div>
          )}
          {!loading && result && (
            <p className="text-zinc-300 whitespace-pre-wrap">{result}</p>
          )}
          {!loading && !result && (
            <p className="text-zinc-700 italic">Results will appear here after running.</p>
          )}
        </div>
      </div>
    </div>
  );
}
