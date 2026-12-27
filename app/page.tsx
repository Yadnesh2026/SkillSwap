import { ArrowRight, BookOpen, Repeat2, Users } from "lucide-react";
import Hero from "../components/Hero";
import StaticLink from "../components/StaticLink";
import { skills } from "./data/skills";

const values = [
  {
    icon: Repeat2,
    title: "Learning goes both ways",
    description:
      "Bring something you know and leave with something new. Every learner has experience worth sharing.",
  },
  {
    icon: Users,
    title: "Built around people",
    description:
      "Skill swaps create a reason to meet, collaborate, and learn alongside someone new.",
  },
  {
    icon: BookOpen,
    title: "Start small, grow steadily",
    description:
      "Pick one skill, set a simple goal, and learn by making things together.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0d14]">
      <Hero />

      <section className="bg-[#10121a] px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-200">
              THE SKILLSWAP IDEA
            </span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white md:text-5xl">
              Learn by sharing what you know.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-400">
              SkillSwap makes peer-to-peer learning feel simple: start with a
              skill, share your experience, and find a learning goal to work
              toward.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/8 bg-[#171a24] p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b0d14] px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">
                A FEW PLACES TO START
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                Find a skill that sparks your curiosity.
              </h2>
            </div>
            <StaticLink
              href="/skills/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
            >
              Browse all {skills.length} skills <ArrowRight size={17} />
            </StaticLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.slice(0, 4).map((skill) => (
              <StaticLink
                key={skill.id}
                href="/skills/"
                className="group rounded-2xl border border-white/8 bg-[#151822] p-6 transition hover:-translate-y-1 hover:border-violet-300/35"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-violet-300">
                  {skill.category}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {skill.description}
                </p>
              </StaticLink>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#141722] px-5 py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              Ready to trade skills and start learning?
            </h2>
            <p className="mt-3 leading-relaxed text-slate-400">
              Tell us what you can teach and what you would like to learn next.
            </p>
          </div>
          <StaticLink
            href="/join/"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-violet-500 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-400"
          >
            Create your profile <ArrowRight size={18} />
          </StaticLink>
        </div>
      </section>
    </main>
  );
}
