import Link from "next/link";
import { ArrowRight, Clock, Users } from "lucide-react";
import type { Skill } from "@/lib/skills-data";
import { CATEGORY_COLORS } from "@/lib/skills-data";
import clsx from "clsx";

interface SkillCardProps {
  skill: Skill;
  compact?: boolean;
}

export default function SkillCard({ skill, compact = false }: SkillCardProps) {
  const categoryClass = CATEGORY_COLORS[skill.category];

  return (
    <Link
      href={`/skills/${skill.slug}`}
      className={clsx(
        "group block bg-zinc-900 border border-zinc-800 rounded-2xl transition-all duration-200",
        "hover:border-zinc-700 hover:bg-zinc-800/60 active:scale-[0.99]",
        compact ? "p-4" : "p-5"
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span
          className={clsx(
            "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
            categoryClass
          )}
        >
          {skill.category}
        </span>
        {skill.featured && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Featured
          </span>
        )}
      </div>

      <h3
        className={clsx(
          "font-semibold text-zinc-100 group-hover:text-white transition-colors mb-2",
          compact ? "text-sm" : "text-base"
        )}
      >
        {skill.name}
      </h3>

      {!compact && (
        <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2 mb-4">
          {skill.description}
        </p>
      )}

      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3 text-xs text-zinc-600">
          <span className="flex items-center gap-1">
            <Clock size={12} strokeWidth={1.5} />
            {skill.avgRuntime}
          </span>
          <span className="flex items-center gap-1">
            <Users size={12} strokeWidth={1.5} />
            {skill.usageCount.toLocaleString()}
          </span>
        </div>
        <ArrowRight
          size={14}
          strokeWidth={1.5}
          className="text-zinc-600 group-hover:text-blue-400 group-hover:translate-x-0.5 transition-all duration-150"
        />
      </div>
    </Link>
  );
}
