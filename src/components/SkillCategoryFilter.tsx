"use client";

import { useState } from "react";
import clsx from "clsx";
import type { SkillCategory } from "@/lib/skills-data";
import { CATEGORIES } from "@/lib/skills-data";

interface SkillCategoryFilterProps {
  onChange: (category: SkillCategory | "All") => void;
  counts?: Partial<Record<SkillCategory | "All", number>>;
}

export default function SkillCategoryFilter({
  onChange,
  counts = {},
}: SkillCategoryFilterProps) {
  const [active, setActive] = useState<SkillCategory | "All">("All");

  const all: Array<SkillCategory | "All"> = ["All", ...CATEGORIES];

  function handleClick(cat: SkillCategory | "All") {
    setActive(cat);
    onChange(cat);
  }

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((cat) => (
        <button
          key={cat}
          onClick={() => handleClick(cat)}
          className={clsx(
            "px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 active:scale-95",
            active === cat
              ? "bg-blue-500 border-blue-500 text-white"
              : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
          )}
        >
          {cat}
          {counts[cat] !== undefined && (
            <span
              className={clsx(
                "ml-1.5 text-[10px]",
                active === cat ? "text-blue-200" : "text-zinc-600"
              )}
            >
              {counts[cat]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
