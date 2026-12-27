
"use client";

import { useState } from "react";
import {
  Repeat2,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import StaticLink from "./StaticLink";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Explore Skills", href: "/skills/" },
    { name: "How It Works", href: "/how-it-works/" },
    { name: "About", href: "/about/" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0d14]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">

        {/* Logo */}
        <StaticLink href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center text-white shadow-lg shadow-violet-950/40">
            <Repeat2 size={23} />
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-white">
            Skill<span className="text-violet-300">Swap.</span>
          </span>
        </StaticLink>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <StaticLink
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-violet-300"
            >
              {link.name}
            </StaticLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <StaticLink
          href="/join/"
          className="hidden md:flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
        >
          Join Community
          <ArrowUpRight size={16} />
        </StaticLink>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-slate-200"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div id="mobile-navigation" className="md:hidden border-t border-white/10 bg-[#0b0d14] px-5 pb-5">
          {links.map((link) => (
            <StaticLink
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 font-medium text-slate-300"
            >
              {link.name}
            </StaticLink>
          ))}

          <StaticLink
            href="/join/"
            onClick={() => setMenuOpen(false)}
            className="mt-3 block rounded-xl bg-violet-500 py-3 text-center font-semibold text-white"
          >
            Join Community
          </StaticLink>
        </div>
      )}
    </nav>
  );
}
