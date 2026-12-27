import type { Metadata } from "next";
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Lightbulb,
  Mic,
  Palette,
  Repeat2,
  Sparkles,
} from "lucide-react";
import StaticLink from "../../components/StaticLink";

export const metadata: Metadata = {
  title: "About SkillSwap",
  description:
    "Learn about SkillSwap's mission to make student-to-student learning more collaborative.",
};

const principles = [
  {
    icon: HeartHandshake,
    title: "Everyone has something to offer",
    description:
      "Learning is not one-way. Students bring different experiences, strengths, and perspectives to every exchange.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity comes first",
    description:
      "You do not need a perfect plan or a long résumé. A question and a willingness to share are a great start.",
  },
  {
    icon: Sparkles,
    title: "Progress over perfection",
    description:
      "Small, practical sessions can build confidence. Try something, learn from it, and keep going together.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0d14]">
      <section className="relative isolate px-5 py-16 sm:py-24">
        <div className="pointer-events-none absolute -right-40 -top-28 -z-10 h-[34rem] w-[34rem] rounded-full bg-violet-600/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-44 left-1/4 -z-10 h-96 w-96 rounded-full bg-fuchsia-500/5 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <header className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-200">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              A community built on sharing
            </span>
            <h1 className="mt-7 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl">
              Learning is better when it{" "}
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">
                goes both ways.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              SkillSwap is a student-focused project built on a simple belief:
              everyone is both a learner and a teacher. Share a skill you know,
              and make room for something new.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <StaticLink
                href="/how-it-works/"
                className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-400"
              >
                How SkillSwap works <ArrowRight size={18} />
              </StaticLink>
              <StaticLink
                href="/skills/"
                className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-slate-100 transition hover:border-violet-300/50 hover:bg-white/10"
              >
                Explore skills
              </StaticLink>
            </div>
            <div className="mt-8 flex items-center gap-3 text-sm text-slate-400">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-emerald-300">
                <BookOpen size={17} />
              </span>
              No experts needed. Just bring something you have learned.
            </div>
          </header>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/15 via-transparent to-fuchsia-500/10 blur-2xl" />
            <div className="relative rounded-[1.75rem] border border-white/10 bg-[#141722]/95 p-5 shadow-2xl shadow-black/30 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">
                    The SkillSwap idea
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    Knowledge moves both ways.
                  </h2>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-400/15 text-violet-200">
                  <Repeat2 size={21} />
                </span>
              </div>

              <div className="mt-7 space-y-3">
                <article className="flex items-center gap-4 rounded-2xl border border-violet-300/10 bg-violet-400/8 p-4 sm:p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-300/10 text-violet-200">
                    <Palette size={21} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-violet-200">
                      A skill to share
                    </p>
                    <h3 className="mt-1 truncate font-semibold text-white">
                      Graphic design
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                    Teach
                  </span>
                </article>

                <div className="flex items-center gap-3 px-6">
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-violet-300/30 to-transparent" />
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#1b1e29] text-fuchsia-200">
                    <Repeat2 size={17} />
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-transparent via-fuchsia-300/30 to-transparent" />
                </div>

                <article className="flex items-center gap-4 rounded-2xl border border-cyan-300/10 bg-cyan-300/5 p-4 sm:p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                    <Mic size={21} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-cyan-200">
                      Something new to learn
                    </p>
                    <h3 className="mt-1 truncate font-semibold text-white">
                      Public speaking
                    </h3>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">
                    Learn
                  </span>
                </article>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-300/10 text-emerald-200">
                  <HeartHandshake size={19} />
                </span>
                <p className="text-sm leading-relaxed text-slate-300">
                  A more personal, collaborative way to grow.
                </p>
                <Sparkles size={17} className="ml-auto shrink-0 text-violet-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">
              WHAT WE BELIEVE
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Good learning starts with sharing.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-white/8 bg-[#151822] p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Icon size={22} />
                </span>
                <h2 className="mt-5 text-xl font-bold text-white">{title}</h2>
                <p className="mt-3 leading-relaxed text-slate-400">
                  {description}
                </p>
              </article>
            ))}
          </div>

          <section className="mt-8 grid gap-8 rounded-2xl border border-white/8 bg-[#141722] p-7 sm:p-9 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-2xl font-bold text-white">
                Learning should feel more collaborative.
              </h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
                Whether you are exploring design, practicing a presentation, or
                learning to code, sharing the journey can make new skills feel
                more approachable.
              </p>
            </div>
            <StaticLink
              href="/skills/"
              className="inline-flex items-center gap-2 font-semibold text-violet-300 transition hover:text-violet-200"
            >
              Explore the library <ArrowRight size={17} />
            </StaticLink>
          </section>
        </div>
      </section>
    </main>
  );
}
