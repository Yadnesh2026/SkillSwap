import type { Metadata } from "next";
import { ArrowRight, Check, Compass, MessageCircle, Repeat2 } from "lucide-react";
import StaticLink from "../../components/StaticLink";

export const metadata: Metadata = {
  title: "How It Works | SkillSwap",
  description:
    "Learn how to find a skill, share what you know, and plan a student skill swap.",
};

const steps = [
  {
    number: "01",
    icon: Compass,
    title: "Choose something to learn",
    description:
      "Browse the skill library and pick a skill that fits your curiosity. Start with one clear goal, such as building a simple webpage or getting comfortable with public speaking.",
    tip: "Keep your first goal small and specific.",
  },
  {
    number: "02",
    icon: Repeat2,
    title: "Bring a skill to share",
    description:
      "Think about what you can already do. It could be a class subject, a creative hobby, or a practical skill you have picked up outside school.",
    tip: "You do not need to be an expert to help someone get started.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Plan a fair exchange",
    description:
      "Talk through what each person wants to learn, agree on a format and schedule, and decide what a useful first session would look like.",
    tip: "Set expectations together before you begin.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-[#0b0d14] px-5 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-violet-300/15 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-200">
            HOW IT WORKS
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            A simple exchange. A lasting skill.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">
            SkillSwap is built around a simple idea: learning is more rewarding
            when everyone gets to contribute. Start with a goal, share your
            experience, and shape the exchange together.
          </p>
        </header>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {steps.map(({ number, icon: Icon, title, description, tip }) => (
            <article
              key={number}
              className="flex flex-col rounded-2xl border border-white/8 bg-[#151822] p-7"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-violet-300">
                  STEP {number}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300">
                  <Icon size={21} />
                </span>
              </div>
              <h2 className="mt-6 text-xl font-bold text-white">{title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-slate-400">
                {description}
              </p>
              <div className="mt-6 flex items-start gap-2 border-t border-white/10 pt-5 text-sm text-slate-300">
                <Check size={17} className="mt-0.5 shrink-0 text-emerald-300" />
                <span>{tip}</span>
              </div>
            </article>
          ))}
        </div>

        <section className="mt-8 rounded-2xl border border-violet-300/15 bg-violet-400/5 p-7 sm:p-9">
          <h2 className="text-2xl font-bold text-white">
            Make the exchange work for both of you
          </h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-400">
            Decide what you want to accomplish, how you prefer to learn, and
            when you are both available. A good swap is collaborative—not a
            test, and not a competition.
          </p>
          <StaticLink
            href="/join/"
            className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-300 transition hover:text-violet-200"
          >
            Tell us about your skills <ArrowRight size={17} />
          </StaticLink>
        </section>
      </div>
    </main>
  );
}
