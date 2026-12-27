import StaticLink from "./StaticLink";

const links = [
  { label: "Explore Skills", href: "/skills/" },
  { label: "How It Works", href: "/how-it-works/" },
  { label: "About", href: "/about/" },
  { label: "Join Community", href: "/join/" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#08090e] px-5 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <StaticLink href="/" className="text-3xl font-extrabold">
              Skill<span className="text-violet-400">Swap.</span>
            </StaticLink>
            <p className="mt-3 text-sm text-slate-400">
              Learn together. Grow together.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-300">
            {links.map((link) => (
              <StaticLink
                key={link.href}
                href={link.href}
                className="transition hover:text-violet-300"
              >
                {link.label}
              </StaticLink>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-white/10 pt-7 text-center text-sm text-slate-500">
          © 2026 SkillSwap. Built for curious minds.
        </div>
      </div>
    </footer>
  );
}
