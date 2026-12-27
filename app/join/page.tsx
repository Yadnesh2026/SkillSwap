import type { Metadata } from "next";
import { Check, Sparkles } from "lucide-react";
import SkillSubmissionForm from "../../components/SkillSubmission";

export const metadata: Metadata = {
  title: "Join SkillSwap",
  description:
    "Share a skill you can teach and tell SkillSwap what you would like to learn.",
};

const reminders = [
  "Name one skill you are comfortable sharing.",
  "Choose a specific skill you want to explore.",
  "Be open to learning together at your own pace.",
];

export default function JoinPage() {
  return (
    <main className="min-h-screen bg-[#10121a] px-5 py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <section className="pt-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-200">
            <Sparkles size={15} />
            YOUR FIRST STEP
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Bring a skill. Leave with a new one.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-400">
            Start by sharing what you know and what you hope to learn. A good
            skill swap is based on curiosity, clear goals, and a willingness to
            help each other.
          </p>

          <div className="mt-8 rounded-2xl border border-white/8 bg-[#171a24] p-6">
            <h2 className="font-bold text-white">A few ideas to get started</h2>
            <ul className="mt-4 space-y-3">
              {reminders.map((reminder) => (
                <li key={reminder} className="flex items-start gap-3 text-sm text-slate-300">
                  <Check size={17} className="mt-0.5 shrink-0 text-emerald-300" />
                  <span>{reminder}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-500">
            This prototype does not require an account and does not save or
            send your details. Submitting the form shows a confirmation on this
            page only.
          </p>
        </section>

        <SkillSubmissionForm />
      </div>
    </main>
  );
}
