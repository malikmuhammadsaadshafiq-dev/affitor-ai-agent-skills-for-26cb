import Link from "next/link";
import { Zap } from "lucide-react";

const NAV_LINKS = [
  { href: "/skills", label: "Skills" },
  { href: "/playground", label: "Playground" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center transition-transform duration-150 group-hover:scale-110 active:scale-95">
            <Zap size={14} strokeWidth={2.5} className="text-white" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-zinc-50">Affitor</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-50 rounded-md transition-colors duration-150 hover:bg-zinc-800/50"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/login"
            className="hidden sm:block px-3 py-1.5 text-sm text-zinc-400 hover:text-zinc-50 transition-colors duration-150"
          >
            Log in
          </Link>
          <Link
            href="/login?mode=signup"
            className="px-3 py-1.5 text-sm font-medium bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-all duration-150 active:scale-95"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
