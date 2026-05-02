import Link from "next/link";
import { Check, Minus, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = { title: "Pricing — Affitor" };

const TIERS = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "For solo affiliates who want to explore.",
    cta: "Get started free",
    ctaHref: "/login?mode=signup",
    highlight: false,
    features: [
      "50 skill runs per month",
      "Access to 15 core skills",
      "Playground access",
      "API access (rate limited)",
      null,
      null,
      null,
    ],
  },
  {
    name: "Pro",
    price: "$49",
    period: "/month",
    description: "For active affiliate marketers who ship daily.",
    cta: "Start Pro trial",
    ctaHref: "/login?mode=signup&plan=pro",
    highlight: true,
    features: [
      "2,000 skill runs per month",
      "Access to all 50+ skills",
      "Playground + API access",
      "Run history + saved favorites",
      "Webhook delivery",
      "Priority support",
      null,
    ],
  },
  {
    name: "Team",
    price: "$149",
    period: "/month",
    description: "For agencies and teams running multiple affiliate sites.",
    cta: "Start Team trial",
    ctaHref: "/login?mode=signup&plan=team",
    highlight: false,
    features: [
      "Unlimited skill runs",
      "Access to all 50+ skills",
      "Multi-user accounts (up to 8)",
      "Run history + saved favorites",
      "Webhook delivery",
      "Priority support",
      "Custom skill development",
    ],
  },
];

const FEATURE_ROWS = [
  { label: "Monthly skill runs", values: ["50", "2,000", "Unlimited"] },
  { label: "Skills available", values: ["15", "50+", "50+"] },
  { label: "API access", values: [true, true, true] },
  { label: "Playground", values: [true, true, true] },
  { label: "Run history", values: [false, true, true] },
  { label: "Webhooks", values: [false, true, true] },
  { label: "Team seats", values: ["1", "1", "8"] },
  { label: "Custom skills", values: [false, false, true] },
  { label: "Priority support", values: [false, true, true] },
];

export default function PricingPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h1 className="text-3xl sm:text-4xl font-bold text-zinc-50 tracking-tight mb-4">
              Straightforward pricing
            </h1>
            <p className="text-sm text-zinc-500 max-w-[44ch] mx-auto">
              Start free and scale as your affiliate revenue grows. No usage surprises.
            </p>
          </div>

          {/* Tier cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-6 flex flex-col ${
                  tier.highlight
                    ? "bg-blue-500/10 border-2 border-blue-500/40"
                    : "bg-zinc-900 border border-zinc-800"
                }`}
              >
                {tier.highlight && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold mb-4 self-start">
                    <Zap size={11} strokeWidth={2} />
                    Most popular
                  </div>
                )}
                <h2 className="text-base font-bold text-zinc-50 mb-1">{tier.name}</h2>
                <p className="text-xs text-zinc-500 mb-5">{tier.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-3xl font-bold text-zinc-50 tracking-tight">{tier.price}</span>
                  <span className="text-sm text-zinc-500">{tier.period}</span>
                </div>

                <Link
                  href={tier.ctaHref}
                  className={`w-full py-2.5 rounded-xl text-sm font-medium text-center transition-all duration-150 active:scale-[0.98] mb-6 ${
                    tier.highlight
                      ? "bg-blue-500 hover:bg-blue-600 text-white"
                      : "bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700"
                  }`}
                >
                  {tier.cta}
                </Link>

                <ul className="space-y-2.5">
                  {tier.features.map((feat, i) =>
                    feat ? (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-400">
                        <Check size={13} strokeWidth={2} className="text-emerald-400 shrink-0 mt-0.5" />
                        {feat}
                      </li>
                    ) : null
                  )}
                </ul>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="overflow-x-auto">
            <h2 className="text-base font-semibold text-zinc-200 mb-5">Full comparison</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-3 pr-4 text-xs text-zinc-500 font-medium w-1/2">Feature</th>
                  {TIERS.map((t) => (
                    <th key={t.name} className="text-center py-3 px-3 text-xs font-semibold text-zinc-200">
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FEATURE_ROWS.map((row) => (
                  <tr key={row.label} className="border-b border-zinc-800/50">
                    <td className="py-3 pr-4 text-xs text-zinc-400">{row.label}</td>
                    {row.values.map((val, i) => (
                      <td key={i} className="py-3 px-3 text-center">
                        {typeof val === "boolean" ? (
                          val ? (
                            <Check size={14} strokeWidth={2} className="text-emerald-400 mx-auto" />
                          ) : (
                            <Minus size={14} strokeWidth={1.5} className="text-zinc-700 mx-auto" />
                          )
                        ) : (
                          <span className="text-xs text-zinc-300">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FAQ */}
          <div className="mt-20">
            <h2 className="text-lg font-bold text-zinc-50 tracking-tight mb-8">Common questions</h2>
            <div className="space-y-5">
              {[
                {
                  q: "What counts as a skill run?",
                  a: "Each time you execute a skill — whether through the Playground or via the API — it counts as one run, regardless of output length.",
                },
                {
                  q: "Can I switch plans at any time?",
                  a: "Yes. Upgrades take effect immediately. Downgrades apply at the start of your next billing cycle.",
                },
                {
                  q: "Is there a free trial for paid plans?",
                  a: "Pro and Team both include a 14-day trial. No card required to start.",
                },
                {
                  q: "Do unused runs roll over?",
                  a: "Unused runs do not roll over. They reset on your billing date each month.",
                },
              ].map((item) => (
                <div key={item.q} className="py-4 border-b border-zinc-800/60">
                  <p className="text-sm font-semibold text-zinc-200 mb-2">{item.q}</p>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
