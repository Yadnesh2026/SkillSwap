import type { Metadata } from "next";
import SkillExplorer from "../../components/SkillExploer";

export const metadata: Metadata = {
  title: "Explore Skills | SkillSwap",
  description:
    "Browse and filter skills you can learn or share with the SkillSwap community.",
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#10121a]">
      <section className="px-5 pb-6 pt-16 sm:pt-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Find a skill to{" "}
            <span className="text-violet-300">learn and share.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
            Browse skills across technology, design, communication, and more.
            Search by name or filter by category to find a place to start.
          </p>
        </div>
      </section>
      <SkillExplorer />
    </main>
  );
}
