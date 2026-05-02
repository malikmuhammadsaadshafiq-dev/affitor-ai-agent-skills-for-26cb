"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillCard from "@/components/SkillCard";
import SkillCategoryFilter from "@/components/SkillCategoryFilter";
import EmptyState from "@/components/EmptyState";
import { SKILLS, CATEGORIES, type SkillCategory } from "@/lib/skills-data";

export default function SkillsPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<SkillCategory | "All">("All");

  const counts = useMemo(() => {
    const all: Partial<Record<SkillCategory | "All", number>> = { All: SKILLS.length };
    CATEGORIES.forEach((cat) => {
      all[cat] = SKILLS.filter((s) => s.category === cat).length;
    });
    return all;
  }, []);

  const filtered = useMemo(() => {
    return SKILLS.filter((skill) => {
      const matchCat = activeCategory === "All" || skill.category === activeCategory;
      const q = query.toLowerCase();
      const matchSearch =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.description.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [query, activeCategory]);

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-zinc-50 tracking-tight mb-2">
              Skill Library
            </h1>
            <p className="text-sm text-zinc-500">
              {SKILLS.length} AI agent skills for affiliate marketing — browse, filter, and run.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <Search
                size={15}
                strokeWidth={1.5}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 pointer-events-none"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search skills..."
                className="w-full pl-9 pr-9 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 transition-colors"
                >
                  <X size={13} strokeWidth={2} />
                </button>
              )}
            </div>

            {/* Filter */}
            <SkillCategoryFilter onChange={setActiveCategory} counts={counts} />
          </div>

          {/* Results summary */}
          {(query || activeCategory !== "All") && (
            <p className="text-xs text-zinc-600 mb-5">
              {filtered.length} skill{filtered.length !== 1 ? "s" : ""} found
              {activeCategory !== "All" && <span> in <span className="text-zinc-400">{activeCategory}</span></span>}
              {query && <span> matching <span className="text-zinc-400">&quot;{query}&quot;</span></span>}
            </p>
          )}

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((skill) => (
                <SkillCard key={skill.slug} skill={skill} />
              ))}
            </div>
          ) : (
            <EmptyState
              variant="search"
              title="No skills found"
              description={`No skills match "${query}" in ${activeCategory === "All" ? "any category" : activeCategory}. Try adjusting your search.`}
              action={
                <button
                  onClick={() => { setQuery(""); setActiveCategory("All"); }}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-xs font-medium text-zinc-200 transition-all duration-150 active:scale-95"
                >
                  Clear filters
                </button>
              }
            />
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
