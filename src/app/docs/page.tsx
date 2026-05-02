import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodeSnippet from "@/components/CodeSnippet";
import Link from "next/link";

export const metadata = { title: "Documentation — Affitor" };

const SECTIONS = [
  { id: "quickstart", label: "Quickstart" },
  { id: "authentication", label: "Authentication" },
  { id: "running-skills", label: "Running Skills" },
  { id: "streaming", label: "Streaming" },
  { id: "sdk", label: "SDK Reference" },
  { id: "webhooks", label: "Webhooks" },
  { id: "errors", label: "Error Handling" },
  { id: "rate-limits", label: "Rate Limits" },
];

const INSTALL_CODE = `npm install @affitor/sdk`;

const INIT_CODE = `import { AffitorClient } from '@affitor/sdk';

const affitor = new AffitorClient({
  apiKey: process.env.AFFITOR_API_KEY,
});`;

const RUN_CODE = `// Run any skill by slug
const result = await affitor.run('keyword-gap-analyzer', {
  domain: 'https://yoursite.com',
  competitor1: 'https://competitor.com',
  niche: 'email marketing tools',
});

console.log(result.output);
// "Found 47 keyword gaps. Top opportunity: 'best email autoresponder...'"`;

const STREAM_CODE = `// Stream output for long-running skills
const stream = await affitor.stream('blog-post-brief-generator', {
  topic: 'best VPN for streaming',
  article_type: 'Roundup review',
});

for await (const chunk of stream) {
  process.stdout.write(chunk.delta);
}`;

const WEBHOOK_CODE = `// POST https://your-endpoint.com/affitor-webhook
{
  "event": "skill.completed",
  "skill_slug": "keyword-gap-analyzer",
  "run_id": "run_7f91a599",
  "status": "success",
  "output": "Found 47 keyword gaps...",
  "runtime_ms": 11340
}`;

export default function DocsPage() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10">
            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-20">
                <p className="text-[10px] font-semibold text-zinc-600 uppercase tracking-widest mb-4">
                  On this page
                </p>
                <nav className="space-y-1">
                  {SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block px-3 py-2 text-sm text-zinc-500 hover:text-zinc-200 rounded-lg hover:bg-zinc-800/50 transition-all duration-150"
                    >
                      {sec.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-8 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                  <p className="text-xs font-semibold text-blue-400 mb-1.5">Need help?</p>
                  <p className="text-xs text-zinc-500 mb-3">Reach out to our support team anytime.</p>
                  <a href="mailto:support@affitor.io" className="text-xs text-blue-400 hover:text-blue-300 transition-colors">
                    support@affitor.io
                  </a>
                </div>
              </div>
            </aside>

            {/* Content */}
            <div className="min-w-0 space-y-14">
              <div>
                <h1 className="text-2xl font-bold text-zinc-50 tracking-tight mb-3">Documentation</h1>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-[60ch]">
                  Everything you need to integrate Affitor agent skills into your affiliate stack. The SDK is TypeScript-first with full Node.js support.
                </p>
              </div>

              {/* Quickstart */}
              <section id="quickstart" className="scroll-mt-24">
                <h2 className="text-lg font-bold text-zinc-100 tracking-tight mb-4">Quickstart</h2>
                <p className="text-sm text-zinc-400 leading-relaxed mb-5 max-w-[60ch]">
                  Install the SDK, initialize with your API key, and run your first skill in under 2 minutes.
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-2">1. Install</p>
                    <CodeSnippet code={INSTALL_CODE} language="bash" title="terminal" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-2">2. Initialize</p>
                    <CodeSnippet code={INIT_CODE} language="TypeScript" title="client.ts" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-2">3. Run a skill</p>
                    <CodeSnippet code={RUN_CODE} language="TypeScript" title="run-skill.ts" />
                  </div>
                </div>
              </section>

              {/* Authentication */}
              <section id="authentication" className="scroll-mt-24">
                <h2 className="text-lg font-bold text-zinc-100 tracking-tight mb-4">Authentication</h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-[60ch] mb-4">
                  All API requests must include your API key as a Bearer token. Generate your key from the{" "}
                  <Link href="/dashboard" className="text-blue-400 hover:text-blue-300 transition-colors">
                    dashboard settings
                  </Link>
                  .
                </p>
                <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 font-mono text-xs">
                  <span className="text-zinc-500">Authorization: </span>
                  <span className="text-zinc-200">Bearer sk_live_your_api_key_here</span>
                </div>
                <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <p className="text-xs text-amber-400 font-medium mb-1">Keep your API key secret</p>
                  <p className="text-xs text-zinc-500">Never expose your key in client-side code. Use environment variables.</p>
                </div>
              </section>

              {/* Running skills */}
              <section id="running-skills" className="scroll-mt-24">
                <h2 className="text-lg font-bold text-zinc-100 tracking-tight mb-4">Running Skills</h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-[60ch] mb-5">
                  Call any skill by its slug. Each skill defines its own required and optional inputs. Find the full input schema on the{" "}
                  <Link href="/skills" className="text-blue-400 hover:text-blue-300 transition-colors">
                    skill detail pages
                  </Link>
                  .
                </p>
                <CodeSnippet code={RUN_CODE} language="TypeScript" title="run-skill.ts" />
              </section>

              {/* Streaming */}
              <section id="streaming" className="scroll-mt-24">
                <h2 className="text-lg font-bold text-zinc-100 tracking-tight mb-4">Streaming</h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-[60ch] mb-5">
                  For skills that generate long text outputs, use the streaming API to receive output chunks as they are generated.
                </p>
                <CodeSnippet code={STREAM_CODE} language="TypeScript" title="stream-skill.ts" />
              </section>

              {/* Webhooks */}
              <section id="webhooks" className="scroll-mt-24">
                <h2 className="text-lg font-bold text-zinc-100 tracking-tight mb-4">Webhooks</h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-[60ch] mb-5">
                  Configure a webhook endpoint in your dashboard to receive notifications when async skill runs complete.
                </p>
                <CodeSnippet code={WEBHOOK_CODE} language="JSON" title="webhook-payload.json" />
              </section>

              {/* Rate limits */}
              <section id="rate-limits" className="scroll-mt-24">
                <h2 className="text-lg font-bold text-zinc-100 tracking-tight mb-4">Rate Limits</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-zinc-800">
                        <th className="text-left py-2.5 pr-4 text-zinc-500 font-medium">Plan</th>
                        <th className="text-left py-2.5 px-4 text-zinc-500 font-medium">Runs/minute</th>
                        <th className="text-left py-2.5 px-4 text-zinc-500 font-medium">Concurrent runs</th>
                        <th className="text-left py-2.5 px-4 text-zinc-500 font-medium">Monthly cap</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800/50">
                      {[
                        ["Free", "5", "1", "50"],
                        ["Pro", "30", "5", "2,000"],
                        ["Team", "120", "20", "Unlimited"],
                      ].map(([plan, rpm, concurrent, cap]) => (
                        <tr key={plan}>
                          <td className="py-3 pr-4 text-zinc-300 font-medium">{plan}</td>
                          <td className="py-3 px-4 text-zinc-400 font-mono">{rpm}</td>
                          <td className="py-3 px-4 text-zinc-400 font-mono">{concurrent}</td>
                          <td className="py-3 px-4 text-zinc-400 font-mono">{cap}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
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
