import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Users, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodeSnippet from "@/components/CodeSnippet";
import SkillRunner from "@/components/SkillRunner";
import { getSkillBySlug, SKILLS, CATEGORY_COLORS } from "@/lib/skills-data";

interface SkillDetailPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return SKILLS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: SkillDetailPageProps) {
  const skill = getSkillBySlug(params.slug);
  if (!skill) return {};
  return {
    title: `${skill.name} — Affitor`,
    description: skill.description,
  };
}

export default function SkillDetailPage({ params }: SkillDetailPageProps) {
  const skill = getSkillBySlug(params.slug);
  if (!skill) notFound();

  const categoryClass = CATEGORY_COLORS[skill.category];

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-zinc-600 mb-8">
            <Link href="/skills" className="flex items-center gap-1 hover:text-zinc-400 transition-colors">
              <ArrowLeft size={12} strokeWidth={1.5} />
              Skills
            </Link>
            <ChevronRight size={11} strokeWidth={1.5} />
            <span className="text-zinc-500">{skill.name}</span>
          </nav>

          {/* Header */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${categoryClass}`}>
                {skill.category}
              </span>
              {skill.featured && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Featured
                </span>
              )}
              <div className="flex items-center gap-3 ml-auto text-xs text-zinc-600">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} strokeWidth={1.5} />
                  Avg {skill.avgRuntime}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users size={12} strokeWidth={1.5} />
                  {skill.usageCount.toLocaleString()} runs
                </span>
              </div>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight mb-3">
              {skill.name}
            </h1>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-[60ch]">
              {skill.longDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
            {/* Left column */}
            <div className="space-y-8">
              {/* Live runner */}
              <section className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h2 className="text-sm font-semibold text-zinc-200 mb-5">Run this skill</h2>
                <SkillRunner skill={skill} />
              </section>

              {/* Sample run */}
              <section>
                <h2 className="text-sm font-semibold text-zinc-200 mb-4">Sample run</h2>
                <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden">
                  <div className="px-5 py-4 border-b border-zinc-800">
                    <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-3">Input</p>
                    <div className="space-y-2">
                      {Object.entries(skill.sampleRun.input).map(([k, v]) => (
                        <div key={k} className="flex gap-3 text-xs">
                          <span className="text-zinc-600 font-mono w-28 shrink-0">{k}</span>
                          <span className="text-zinc-300 font-mono">{v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-xs font-medium text-zinc-500 uppercase tracking-widest mb-3">Output</p>
                    <p className="text-sm text-zinc-300 font-mono leading-relaxed">{skill.sampleRun.output}</p>
                  </div>
                </div>
              </section>

              {/* Install snippet */}
              <section>
                <h2 className="text-sm font-semibold text-zinc-200 mb-4">Install snippet</h2>
                <CodeSnippet code={skill.installSnippet} language="TypeScript" title="affitor-sdk.ts" />
              </section>
            </div>

            {/* Right column */}
            <div className="space-y-6">
              {/* Inputs */}
              <section className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h2 className="text-sm font-semibold text-zinc-200 mb-4">Inputs</h2>
                <div className="space-y-3">
                  {skill.inputs.map((inp) => (
                    <div key={inp.name} className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-zinc-300">{inp.label}</p>
                        <p className="text-xs text-zinc-600 font-mono mt-0.5">{inp.name}</p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-500">
                          {inp.type}
                        </span>
                        {inp.required && (
                          <span className="text-[10px] font-medium text-blue-400">required</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Outputs */}
              <section className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h2 className="text-sm font-semibold text-zinc-200 mb-4">Outputs</h2>
                <ul className="space-y-2">
                  {skill.outputs.map((out) => (
                    <li key={out} className="flex items-center gap-2 text-xs text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 shrink-0" />
                      {out}
                    </li>
                  ))}
                </ul>
              </section>

              {/* Quick stats */}
              <section className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800">
                <h2 className="text-sm font-semibold text-zinc-200 mb-4">Details</h2>
                <div className="space-y-2.5">
                  {[
                    { label: "Category", value: skill.category },
                    { label: "Avg runtime", value: skill.avgRuntime },
                    { label: "Total runs", value: skill.usageCount.toLocaleString() },
                    { label: "API endpoint", value: `POST /skills/${skill.slug}/run` },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-xs text-zinc-600">{item.label}</span>
                      <span className="text-xs text-zinc-300 font-mono">{item.value}</span>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
