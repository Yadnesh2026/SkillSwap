
"use client";

import { useState } from "react";
import {
  User,
  BookOpen,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function SkillSubmissionForm() {
  const [form, setForm] = useState({
    name: "",
    teachSkill: "",
    learnSkill: "",
  });

  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage(
      `Thanks, ${form.name.trim()}! You can teach ${form.teachSkill.trim()} and learn ${form.learnSkill.trim()}. Your swap profile is ready.`
    );
    setForm({ name: "", teachSkill: "", learnSkill: "" });
  };

  const fields = [
    {
      name: "name",
      label: "Full name",
      placeholder: "Enter your full name",
      icon: User,
      type: "text",
    },
    {
      name: "teachSkill",
      label: "What can you teach?",
      placeholder: "e.g. Web Development",
      icon: BookOpen,
      type: "text",
    },
    {
      name: "learnSkill",
      label: "What do you want to learn?",
      placeholder: "e.g. Graphic Design",
      icon: GraduationCap,
      type: "text",
    },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-xl rounded-3xl border border-white/10 bg-[#171a24] p-7 shadow-2xl shadow-black/25 md:p-9">

      {/* Form heading */}
      <div className="mb-8">

        <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-400/10 px-3 py-2 text-xs font-bold tracking-wide text-violet-200">
          <Sparkles size={14} />
          JOIN THE COMMUNITY
        </span>

        <h3 className="mt-5 text-3xl font-bold text-white">
          Let&apos;s get started.
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Tell us what you know and what you&apos;d love to learn.
        </p>

      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">

        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div key={field.name}>

              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-semibold text-slate-200"
              >
                {field.label}
              </label>

              <div className="relative">

                <Icon
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  value={form[field.name]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      [field.name]: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#0f1118] py-4 pl-12 pr-4 text-white outline-none transition-all placeholder:text-slate-500 focus:border-violet-400 focus:ring-4 focus:ring-violet-400/10"
                />

              </div>

            </div>
          );
        })}

        {/* Submit button */}
        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-500 py-4 font-semibold text-white shadow-lg shadow-violet-950/40 transition-all hover:bg-violet-400"
        >
          Join SkillSwap
          <ArrowRight size={19} />
        </button>

        {message && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/10 p-4 text-sm text-emerald-200"
          >
            <CheckCircle2 size={19} className="shrink-0" />
            {message}
          </div>
        )}

      </form>

      <p className="mt-6 text-center text-xs text-slate-500">
        This demo confirms your profile locally; it does not save or share your details.
      </p>

    </div>
  );
}
