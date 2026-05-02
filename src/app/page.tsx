import Link from "next/link";
import { ArrowRight, Zap, Search, BarChart2, FileText, Shield, TrendingUp, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SkillCard from "@/components/SkillCard";
import { getFeaturedSkills, CATEGORY_COLORS, type SkillCategory } from "@/lib/skills-data";

const STATS = [
  { label: "Agent skills", value: "50+" },
  { label: "Avg run time", value: "9.4s" },
  { label: "Monthly runs", value: "4.1M" },
  { label: "Affiliate marketers", value: "12,400" },
];

const CATEGORY_META: Array<{
  name: SkillCategory;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  desc: string;
}> = [
  { name: "Research", icon: Search, desc: "Uncover gaps before competitors do" },
  { name: "Optimization", icon: Zap, desc: "Lift conversion rates with precision" },
  { name: "Tracking", icon: BarChart2, desc: "Ensure every click gets attributed" },
  { name: "Content", icon: FileText, desc: "Brief and write faster, rank higher" },
  { name: "Compliance", icon: Shield, desc: "FTC, GDPR, and network rules covered" },
];

const HOW_IT_WORKS: Array<{
  step: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}> = [
  {
    step: "01",
    title: "Browse the skill library",
    desc: "Filter by category, sort by usage, and find the exact skill for your affiliate workflow.",
    icon: Search,
  },
  {
    step: "02",
    title: "Run live in the playground",
    desc: "Fill in inputs, hit run, and see streamed results in seconds. No code required.",
    icon: Play,
  },
  {
    step: "03",
    title: "Integrate via API",
    desc: "Install the SDK and call any skill from your own stack with a single async function call.",
    icon: TrendingUp,
  },
];

const TESTIMONIALS = [
  {
    quote: "The landing page CRO auditor alone recovered $2,200/month. I ran it on 11 pages in under 2 hours.",
    name: "Tobi Renner",
    role: "Affiliate SEO, 8 years",
    avatar: "TR",
  },
  {
    quote: "The affiliate link validator found 14 broken links on my site I had no idea about. Those were real commissions I was losing.",
    name: "Celeste Varga",
    role: "Niche site operator",
    avatar: "CV",
  },
  {
    quote: "I use the blog post brief generator every time. My writers get crystal clear instructions and my content ranks 3x more consistently.",
    name: "Oren Hashimoto",
    role: "Content marketing lead",
    avatar: "OH",
  },
];

export default function HomePage() {
  const featured = getFeaturedSkills();

  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-12 lg:gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse-slow" />
                50+ production-ready agent skills
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-zinc-50 tracking-tighter leading-[1.05] mb-6">
                AI Agent Skills for{" "}
                <span className="text-blue-400">Affiliate</span>{" "}
                Marketers
              </h1>

              <p className="text-base text-zinc-400 leading-relaxed max-w-[52ch] mb-10">
                A library of specialized AI agent skills that research competitors, audit your funnels, validate tracking, and write converting content. Run them via API or the live playground in seconds.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-sm font-medium text-white transition-all duration-150 active:scale-[0.98]"
                >
                  Browse skills
                  <ArrowRight size={15} strokeWidth={2} />
                </Link>
                <Link
                  href="/playground"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-sm font-medium text-zinc-200 transition-all duration-150 active:scale-[0.98]"
                >
                  Try in playground
                </Link>
              </div>

              <div className="mt-12 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {["MK", "AR", "TJ", "PL"].map((init) => (
                    <div
                      key={init}
                      className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-950 flex items-center justify-center text-[10px] font-semibold text-zinc-400"
                    >
                      {init}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-zinc-500">
                  Trusted by <span className="text-zinc-300 font-medium">12,400+</span> affiliate marketers
                </p>
              </div>
            </div>

            {/* Right: Featured skill cards */}
            <div className="hidden lg:grid grid-cols-1 gap-3">
              {featured.slice(0, 3).map((skill) => (
                <SkillCard key={skill.slug} skill={skill} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-zinc-800/60 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-zinc-50 tracking-tight">{stat.value}</div>
              <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight mb-3">
              Skills for every part of your stack
            </h2>
            <p className="text-sm text-zinc-500 max-w-[48ch]">
              Five categories, one goal: extract more revenue from your existing traffic without guessing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {CATEGORY_META.map((cat) => {
              const Icon = cat.icon;
              const colorClass = CATEGORY_COLORS[cat.name];
              return (
                <Link
                  key={cat.name}
                  href={`/skills?category=${cat.name}`}
                  className="group p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/60 transition-all duration-200 active:scale-[0.99]"
                >
                  <div className={`inline-flex items-center justify-center w-9 h-9 rounded-xl mb-4 ${colorClass} border`}>
                    <Icon size={16} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100 mb-1.5">{cat.name}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{cat.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured skills */}
      <section className="py-20 px-4 sm:px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight mb-2">
                Most-used skills
              </h2>
              <p className="text-sm text-zinc-500">The skills generating the most revenue impact right now.</p>
            </div>
            <Link
              href="/skills"
              className="hidden sm:flex items-center gap-1.5 text-sm text-zinc-500 hover:text-blue-400 transition-colors"
            >
              View all <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {featured.map((skill) => (
              <SkillCard key={skill.slug} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight mb-3">
              Three ways to use Affitor
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
                  <div className="flex items-start gap-4 mb-4">
                    <span className="text-xs font-mono text-zinc-700">{item.step}</span>
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                      <Icon size={16} strokeWidth={1.5} className="text-blue-400" />
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100 mb-2">{item.title}</h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-50 tracking-tight mb-10">
            What affiliate marketers are saying
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
                <p className="text-sm text-zinc-300 leading-relaxed mb-6">&quot;{t.quote}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-semibold text-zinc-400">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-200">{t.name}</p>
                    <p className="text-xs text-zinc-600">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight mb-4">
            Start running skills today
          </h2>
          <p className="text-sm text-zinc-500 mb-8">
            Free tier includes 50 skill runs per month. No credit card required.
          </p>
          <Link
            href="/login?mode=signup"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-sm font-medium text-white transition-all duration-150 active:scale-[0.98]"
          >
            Create free account
            <ArrowRight size={15} strokeWidth={2} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
