"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Star, TrendingUp, Zap, Clock, ArrowRight, BarChart2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MetricsChart from "@/components/MetricsChart";
import EmptyState from "@/components/EmptyState";
import { getFeaturedSkills, CATEGORY_COLORS } from "@/lib/skills-data";

const RECENT_RUNS = [
  { skillName: "Keyword Gap Analyzer", category: "Research", status: "done", runtime: "11s", ago: "2 hours ago", slug: "keyword-gap-analyzer" },
  { skillName: "CTA Optimizer", category: "Optimization", status: "done", runtime: "4s", ago: "5 hours ago", slug: "cta-optimizer" },
  { skillName: "Affiliate Link Validator", category: "Compliance", status: "done", runtime: "21s", ago: "Yesterday", slug: "affiliate-link-validator" },
  { skillName: "Blog Post Brief Generator", category: "Content", status: "done", runtime: "8s", ago: "2 days ago", slug: "blog-post-brief-generator" },
  { skillName: "Funnel Drop-Off Detector", category: "Tracking", status: "done", runtime: "14s", ago: "3 days ago", slug: "funnel-drop-off-detector" },
];

const SUMMARY_CARDS = [
  { label: "Total runs this month", value: "247", sub: "+38 from last month", icon: Play },
  { label: "Favorite skills", value: "9", sub: "across 4 categories", icon: Star },
  { label: "Est. revenue impact", value: "$3,840", sub: "attributed this month", icon: TrendingUp },
  { label: "Avg run time", value: "9.2s", sub: "across all skills", icon: Clock },
];

export default function DashboardPage() {
  const [metricView, setMetricView] = useState<"revenue" | "runs">("revenue");
  const favoriteSkills = getFeaturedSkills().slice(0, 4);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-2xl font-bold text-zinc-50 tracking-tight mb-1">Dashboard</h1>
              <p className="text-sm text-zinc-500">Welcome back, Mara. Here is what is happening.</p>
            </div>
            <Link
              href="/playground"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-sm font-medium text-white transition-all duration-150 active:scale-[0.98]"
            >
              <Zap size={14} strokeWidth={2} />
              Run a skill
            </Link>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {SUMMARY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs text-zinc-500">{card.label}</p>
                    <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center">
                      <Icon size={13} strokeWidth={1.5} className="text-zinc-500" />
                    </div>
                  </div>
                  <p className="text-xl font-bold text-zinc-50 tracking-tight">{card.value}</p>
                  <p className="text-xs text-zinc-600 mt-1">{card.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Metrics chart */}
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                <BarChart2 size={16} strokeWidth={1.5} className="text-zinc-500" />
                Performance
              </h2>
              <div className="flex rounded-lg bg-zinc-800 p-0.5 text-xs">
                {(["revenue", "runs"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setMetricView(v)}
                    className={`px-3 py-1.5 rounded-md capitalize transition-all duration-150 ${
                      metricView === v
                        ? "bg-zinc-700 text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <MetricsChart metric={metricView} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
            {/* Recent runs */}
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-zinc-200">Recent runs</h2>
                <Link href="/runs" className="text-xs text-zinc-600 hover:text-blue-400 transition-colors">
                  View all
                </Link>
              </div>

              <div className="divide-y divide-zinc-800/60">
                {RECENT_RUNS.map((run) => {
                  const catClass = CATEGORY_COLORS[run.category as keyof typeof CATEGORY_COLORS];
                  return (
                    <div key={run.skillName} className="flex items-center justify-between py-3 group">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        <div className="min-w-0">
                          <Link
                            href={`/skills/${run.slug}`}
                            className="text-sm text-zinc-200 hover:text-white font-medium truncate block transition-colors"
                          >
                            {run.skillName}
                          </Link>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium border ${catClass}`}>
                              {run.category}
                            </span>
                            <span className="text-xs text-zinc-600">{run.ago}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs text-zinc-600 font-mono">{run.runtime}</span>
                        <Link href={`/playground?skill=${run.slug}`}>
                          <ArrowRight size={13} strokeWidth={1.5} className="text-zinc-700 group-hover:text-blue-400 transition-colors" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Favorites */}
            <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-zinc-200">Favorites</h2>
                <Link href="/skills" className="text-xs text-zinc-600 hover:text-blue-400 transition-colors">
                  Browse skills
                </Link>
              </div>

              {favoriteSkills.length > 0 ? (
                <div className="space-y-2">
                  {favoriteSkills.map((skill) => {
                    const catClass = CATEGORY_COLORS[skill.category];
                    return (
                      <Link
                        key={skill.slug}
                        href={`/skills/${skill.slug}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-800 transition-colors group"
                      >
                        <Star size={13} strokeWidth={1.5} className="text-amber-400 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-zinc-200 truncate">{skill.name}</p>
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-medium border mt-0.5 ${catClass}`}>
                            {skill.category}
                          </span>
                        </div>
                        <ArrowRight size={12} strokeWidth={1.5} className="text-zinc-700 group-hover:text-blue-400 transition-colors shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  variant="skills"
                  title="No favorites yet"
                  description="Star skills in the library to find them here quickly."
                />
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
