import { Zap } from "lucide-react";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Log in — Affitor",
};

interface LoginPageProps {
  searchParams: { mode?: string };
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  const mode = searchParams.mode === "signup" ? "signup" : "login";

  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-16 bg-zinc-950">
      {/* Subtle radial bg */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-xl bg-blue-500 flex items-center justify-center">
            <Zap size={16} strokeWidth={2.5} className="text-white" />
          </div>
          <span className="font-semibold text-zinc-50">Affitor</span>
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-xl font-bold text-zinc-50 tracking-tight mb-1.5">
            {mode === "login" ? "Welcome back" : "Get started free"}
          </h1>
          <p className="text-sm text-zinc-500">
            {mode === "login"
              ? "Log in to your Affitor account"
              : "No credit card required. 50 runs/month free."}
          </p>
        </div>

        <AuthForm defaultMode={mode} />
      </div>
    </div>
  );
}
