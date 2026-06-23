import { Activity, Check, Code2, Database, Server, Settings2, Wrench } from "lucide-react";
import { learningTimeline, skillCategories } from "../data/portfolio.js";

const categoryIcons = [Code2, Code2, Server, Database, Wrench, Settings2];

function SkillCard({ category, index }) {
  const Icon = categoryIcons[index] ?? Code2;

  return (
    <article className="interactive-card rounded-lg p-5">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
        <h3 className="font-bold text-white">{category.title}</h3>
        <span className={`flex items-center gap-1 font-mono text-xs ${category.accent}`}>
          <Icon size={14} aria-hidden="true" />
          {category.code}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span className="chip rounded-md" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function SkillsTimeline() {
  return (
    <section id="skills" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase text-cyan-300">My Toolkit</p>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Technical Expertise</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
          Developing projects using reliable software design practices, language fundamentals, and databases.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => (
          <SkillCard category={category} index={index} key={category.title} />
        ))}
      </div>

      <div className="mt-12">
        <h3 className="border-b border-white/10 pb-3 text-xl font-bold text-white">Learning Timeline</h3>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <article className="panel rounded-lg border-emerald-300/20 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-emerald-300">Completed Path</span>
              <Check size={20} className="text-emerald-300" aria-hidden="true" />
            </div>
            <div className="mt-5 grid gap-3 text-sm text-slate-400">
              {learningTimeline.completed.map((item) => (
                <div className="flex items-center gap-2" key={item}>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-300/15 text-emerald-300 shadow-emerald">
                    <Check size={12} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>

          <article className="panel pulse-border rounded-lg border-amber-300/20 p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-amber-200">Currently Learning</span>
              <Activity size={20} className="text-amber-200" aria-hidden="true" />
            </div>
            <div className="mt-5 grid gap-4">
              {learningTimeline.current.map((item) => (
                <div className="grid gap-2" key={item.label}>
                  <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-300">
                    <span>{item.label}</span>
                    <span>{item.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-200 to-cyan-200"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="panel rounded-lg border-dashed border-white/15 p-5">
            <span className="text-xs font-bold uppercase text-slate-400">Future Horizons</span>
            <div className="mt-5 grid gap-3 text-sm font-medium text-slate-500">
              {learningTimeline.future.map((item) => (
                <div className="flex items-center gap-2" key={item}>
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-500" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
