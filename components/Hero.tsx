
import {
  ArrowRight,
  Sparkles,
  Users,
  BookOpen,
  Zap,
} from "lucide-react";
import StaticLink from "./StaticLink";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0b0d14] px-5 pb-24 pt-20">

      {/* Background decoration */}
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-violet-500/15 blur-3xl" />
      <div className="absolute -bottom-24 -left-32 h-96 w-96 rounded-full bg-fuchsia-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left content */}
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/10 px-4 py-2 text-sm font-semibold text-violet-200">
            <Sparkles size={16} />
            A COMMUNITY BUILT ON SHARING
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Learn together.
            <br />
            <span className="text-violet-300">
              Grow together.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
            Everyone has something valuable to teach.
            Discover new skills, share your knowledge,
            and connect with people who inspire you.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <StaticLink
              href="/skills/"
              className="flex items-center gap-2 rounded-xl bg-violet-500 px-7 py-4 font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:bg-violet-400"
            >
              Explore Skills
              <ArrowRight size={18} />
            </StaticLink>

            <StaticLink
              href="/join/"
              className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-semibold text-slate-100 transition hover:border-violet-300/60 hover:bg-white/10"
            >
              Share Your Skill
            </StaticLink>
          </div>

          {/* Statistics */}
          <div className="mt-12 flex flex-wrap gap-9 border-t border-white/10 pt-8">

            <div>
              <h3 className="text-2xl font-bold text-white">
                8+
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Skills to explore
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                6
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Skill categories
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-white">
                100%
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Community driven
              </p>
            </div>

          </div>
        </div>

        {/* Right visual panel */}
        <div className="relative">

          <div className="rounded-3xl border border-white/10 bg-[#141722]/90 p-7 shadow-2xl shadow-black/30 sm:p-9">

            <div className="flex justify-between items-center mb-9">
              <div>
                <p className="text-sm text-slate-400">
                  YOUR LEARNING JOURNEY
                </p>

                <h3 className="mt-2 text-2xl font-bold text-white">
                  Skills connect us.
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/15 text-violet-300">
                <Zap size={24} />
              </div>
            </div>

            <div className="space-y-4">

              <div className="flex items-center gap-4 rounded-2xl bg-violet-400/10 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-violet-300">
                  <BookOpen size={23} />
                </div>

                <div className="flex-1">
                  <h4 className="font-bold text-white">
                    Learn something new
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Discover skills from others
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-fuchsia-400/10 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-fuchsia-300">
                  <Users size={23} />
                </div>

                <div className="flex-1">
                  <h4 className="font-bold text-white">
                    Share what you know
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Help someone grow
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl bg-cyan-400/10 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-cyan-300">
                  <Sparkles size={23} />
                </div>

                <div className="flex-1">
                  <h4 className="font-bold text-white">
                    Grow together
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    Build meaningful connections
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-7 rounded-2xl border border-white/5 bg-[#0b0d14] p-5 text-white">
              <p className="text-sm text-slate-400">
                The best way to learn
              </p>
              <h4 className="text-xl font-bold mt-1">
                Is to learn from each other.
              </h4>
            </div>

          </div>

          {/* Floating label */}
          <div className="absolute -bottom-6 -left-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#1b1e29] px-5 py-4 shadow-xl shadow-black/30 sm:-left-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
              <Users size={20} />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Learn & Share
              </p>
              <p className="text-xs text-slate-400">
                One community
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
