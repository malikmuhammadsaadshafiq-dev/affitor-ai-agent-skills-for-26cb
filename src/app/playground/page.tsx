"use client";

import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillRunner from "@/components/SkillRunner";
import { SKILLS, CATEGORY_COLORS, type SkillCategory } from "@/lib/skills-data";

export default function PlaygroundPage() {
  const [selectedSlug, setSelectedSlug] = useState(SKILLS[0].slug);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const skill = SKILLS.find((s) => s.slug === selectedSlug) || SKILLS[0];

  const filtered = SKILLS.filter(
    (s) =>
      !search ||
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
  );

  const byCategory = SKILLS.reduce<Partial<Record<SkillCategory, typeof SKILLS>>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category]!.push(s);
    return acc;
  }, {});

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-zinc-50 tracking-tight mb-1.5">Playground</h1>
            <p className="text-sm text-zinc-500">
              Pick a skill, fill in your inputs, and see results instantly. No code needed.
            </p>
          </div>

          {/* Skill selector */}
          <div className="mb-6">
            <label className="block text-xs font-medium text-zinc-400 mb-2">Selected skill</label>
            <div className="relative">
              <button
                onClick={() => setOpen((v) => !v)}
                className="w-full sm:w-auto min-w-[320px] flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${CATEGORY_COLORS[skill.category]}`}
                  >
                    {skill.category}
                  </span>
                  <span className="text-sm text-zinc-100 truncate">{skill.name}</span>
                </div>
                <ChevronDown
                  size={15}
                  strokeWidth={1.5}
                  className={`text-zinc-600 shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
                />
              </button>

              {open && (
                <div className="absolute top-full left-0 mt-2 w-full sm:w-[420px] bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-40 overflow-hidden">
                  {/* Search */}
                  <div className="p-3 border-b border-zinc-800">
                    <div className="relative">
                      <Search size={13} strokeWidth={1.5} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-600" />
                      <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Filter skills..."
                        className="w-full pl-8 pr-3 py-2 rounded-lg bg-zinc-800 border border-zinc-700 text-xs text-zinc-100 placeholder-zinc-600 outline-none"
                        autoFocus
                      />
                    </div>
                  </div>

                  <div className="max-h-72 overflow-y-auto p-2">
                    {filtered.length === 0 ? (
                      <p className="text-xs text-zinc-600 text-center py-6">No skills found</p>
                    ) : (
                      filtered.map((s) => (
                        <button
                          key={s.slug}
                          onClick={() => { setSelectedSlug(s.slug); setOpen(false); setSearch(""); }}
                          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors hover:bg-zinc-800 ${
                            s.slug === selectedSlug ? "bg-zinc-800" : ""
                          }`}
                        >
                          <span className={`shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${CATEGORY_COLORS[s.category]}`}>
                            {s.category}
                          </span>
                          <span className="text-xs text-zinc-200 truncate">{s.name}</span>
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Runner */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-zinc-100 mb-1">{skill.name}</h2>
              <p className="text-xs text-zinc-500 leading-relaxed max-w-[60ch]">{skill.description}</p>
            </div>
            <SkillRunner skill={skill} />
          </div>

          {/* Outputs reference */}
          <div className="mt-6 p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
            <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-3">This skill returns</p>
            <div className="flex flex-wrap gap-2">
              {skill.outputs.map((out) => (
                <span key={out} className="px-2.5 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-xs text-zinc-400">
                  {out}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
