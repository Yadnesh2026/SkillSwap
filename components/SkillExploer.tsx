
"use client";

import { useMemo, useState } from "react";
import {
  Code2,
  Palette,
  Mic,
  Video,
  Camera,
  ChartNoAxesCombined,
  PanelsTopLeft,
  Megaphone,
  Search,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import { skills } from "../app/data/skills";
import StaticLink from "./StaticLink";

const iconMap = {
  code: Code2,
  palette: Palette,
  mic: Mic,
  video: Video,
  camera: Camera,
  chart: ChartNoAxesCombined,
  figma: PanelsTopLeft,
  megaphone: Megaphone,
};

const categories = [
  "All Skills",
  "Technology",
  "Design",
  "Communication",
  "Creative",
  "Business",
];

export default function SkillExplorer() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Skills");

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch =
        skill.name.toLowerCase().includes(search.toLowerCase()) ||
        skill.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All Skills" ||
        skill.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <section id="skills" className="bg-[#10121a] px-5 pb-24 pt-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full max-w-xl">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
              size={20}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search web development, design, photography..."
              className="w-full rounded-2xl border border-white/10 bg-[#171a24] py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-violet-400 focus:ring-4 focus:ring-violet-400/10"
            />
          </div>
          <p className="text-sm text-slate-400">
            <span className="font-bold text-white">{filteredSkills.length}</span>{" "}
            {filteredSkills.length === 1 ? "skill" : "skills"} found
          </p>
        </div>

        {/* Category filters */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="hide-scrollbar mb-8 flex gap-2 overflow-x-auto pb-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-violet-500 text-white shadow-lg shadow-violet-950/40"
                  : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skill cards */}
        {filteredSkills.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {filteredSkills.map((skill) => {
              const Icon =
                iconMap[skill.icon as keyof typeof iconMap];

              return (
                <article
                  key={skill.id}
                  className="group rounded-2xl border border-white/8 bg-[#171a24] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:shadow-xl hover:shadow-black/20"
                >
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-violet-300 transition group-hover:bg-violet-500 group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <span className="rounded-full bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-400">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mb-2 text-lg font-bold text-white">
                    {skill.name}
                  </h3>

                  <p className="min-h-16 text-sm leading-relaxed text-slate-400">
                    {skill.description}
                  </p>

                  <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-slate-400">
                    <span>{skill.level}</span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={13} />
                      {skill.duration}
                    </span>
                  </div>

                  <StaticLink
                    href={`/skills/${skill.slug}/`}
                    className="mt-5 flex items-center justify-between text-sm font-semibold text-violet-300"
                  >
                    Explore skill
                    <ArrowUpRight
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                    />
                  </StaticLink>
                </article>
              );
            })}

          </div>
        ) : (
          <div className="rounded-2xl bg-[#171a24] py-16 text-center">
            <Search size={35} className="mx-auto mb-4 text-slate-500" />

            <h3 className="text-lg font-bold text-white">
              No skills found
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Try searching for another skill or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All Skills");
              }}
              className="mt-5 text-sm font-semibold text-violet-300"
            >
              Clear filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
