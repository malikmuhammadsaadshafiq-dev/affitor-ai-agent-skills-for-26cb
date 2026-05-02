import { Search, Layers, Play, BarChart2 } from "lucide-react";

type EmptyStateVariant = "search" | "skills" | "runs" | "metrics";

const VARIANTS: Record<EmptyStateVariant, {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: string;
  description: string;
}> = {
  search: {
    icon: Search,
    title: "No results found",
    description: "Try adjusting your search or filter to find what you need.",
  },
  skills: {
    icon: Layers,
    title: "No skills in this category",
    description: "Skills are being added regularly. Check back soon or explore another category.",
  },
  runs: {
    icon: Play,
    title: "No runs yet",
    description: "Head to the Playground to run your first skill and see results here.",
  },
  metrics: {
    icon: BarChart2,
    title: "No data to display",
    description: "Run some skills to start seeing your performance metrics here.",
  },
};

interface EmptyStateProps {
  variant?: EmptyStateVariant;
  title?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  variant = "search",
  title,
  description,
  action,
}: EmptyStateProps) {
  const config = VARIANTS[variant];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-5">
        <Icon size={22} strokeWidth={1.5} className="text-zinc-500" />
      </div>
      <h3 className="text-sm font-semibold text-zinc-200 mb-2">
        {title || config.title}
      </h3>
      <p className="text-sm text-zinc-500 max-w-[280px] leading-relaxed">
        {description || config.description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
