import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  GraduationCap,
  Lightbulb,
  Users,
} from "lucide-react";
import StaticLink from "../../../components/StaticLink";
import { skills } from "../../data/skills";

type SkillPageProps = {
  params: Promise<{ slug: string }>;
};

function getSkill(slug: string) {
  return skills.find((skill) => skill.slug === slug);
}

const sessionTitles = [
  "Learn the foundations",
  "Practice together",
  "Create and share",
];

export function generateStaticParams() {
  return skills.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: SkillPageProps): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkill(slug);

  if (!skill) {
    return { title: "Skill not found | SkillSwap" };
  }

  return {
    title: `${skill.name} | SkillSwap`,
    description: skill.description,
  };
}

export default async function SkillDetailsPage({ params }: SkillPageProps) {
  const { slug } = await params;
  const skill = getSkill(slug);

  if (!skill) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0b0d14] px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <nav aria-label="Breadcrumb">
          <StaticLink
            href="/skills/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-violet-300"
          >
            <ArrowLeft size={16} />
            All skills
          </StaticLink>
        </nav>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_0.72fr] lg:gap-16">
          <section>
            <div className="flex flex-wrap gap-2">
              {[skill.category, skill.level].map((label) => (
                <span
                  key={label}
                  className="rounded-full border border-violet-300/15 bg-violet-400/10 px-3.5 py-1.5 text-sm font-medium text-violet-200"
                >
                  {label}
                </span>
              ))}
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              {skill.name}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              {skill.overview}
            </p>

            <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
              <Clock3 size={17} className="text-violet-300" />
              Suggested learning time:{" "}
              <span className="font-semibold text-white">{skill.duration}</span>
            </div>

            <section className="mt-12">
              <h2 className="text-2xl font-bold text-white">
                A suggested learning path
              </h2>
              <p className="mt-2 text-slate-400">
                Use this flexible three-session outline as a starting point.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {skill.topics.map((topic, index) => (
                  <article
                    key={topic}
                    className="rounded-2xl border border-white/8 bg-[#151822] p-5"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-violet-300">
                      Session {index + 1}
                    </p>
                    <h3 className="mt-3 font-bold text-white">
                      {sessionTitles[index]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {topic}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-violet-300/10 bg-violet-400/5 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-400/10 text-violet-200">
                  <Lightbulb size={20} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-violet-200">
                  Starter project
                </p>
                <h2 className="mt-2 text-lg font-bold text-white">
                  {skill.starterProject}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {skill.starterProjectDescription}
                </p>
              </article>

              <article className="rounded-2xl border border-white/8 bg-[#151822] p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200">
                  <Users size={20} />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                  Who this is for
                </p>
                <h2 className="mt-2 text-lg font-bold text-white">
                  A skill for curious learners
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {skill.idealFor}
                </p>
              </article>
            </div>
          </section>

          <aside className="rounded-3xl border border-white/10 bg-[#151822] p-6 shadow-xl shadow-black/20 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/10 text-violet-200">
              <GraduationCap size={24} />
            </span>
            <h2 className="mt-5 text-2xl font-bold text-white">
              Learn it by sharing.
            </h2>
            <p className="mt-3 leading-relaxed text-slate-400">
              SkillSwap is about trading knowledge. Tell us what you can teach
              and what you would like to learn, then use this outline to start
              planning your exchange.
            </p>

            <div className="mt-6 rounded-2xl border border-white/8 bg-[#0f1118] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                A good first step
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Choose one topic above and agree on a small, practical goal for
                your first session.
              </p>
            </div>

            <StaticLink
              href="/join/"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-4 font-semibold text-white transition hover:bg-violet-400"
            >
              Join SkillSwap <ArrowRight size={18} />
            </StaticLink>
            <StaticLink
              href="/skills/"
              className="mt-4 flex w-full items-center justify-center rounded-xl border border-white/10 px-5 py-3.5 font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Explore another skill
            </StaticLink>
          </aside>
        </div>
      </div>
    </main>
  );
}
