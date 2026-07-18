import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  CalendarDays,
  Code2,
  Film,
  Home,
  ListTodo,
  MessageCircle,
  Music,
  Play,
  ShoppingBag,
  Sparkles,
  Warehouse,
  Workflow,
} from "lucide-react";
import EngiWorldSimulator from "./EngiWorldSimulator.jsx";
import { projects } from "../data/portfolio.js";

const projectIcons = {
  flatmate: Home,
  engiworld: BookOpen,
  jarvis: Bot,
  movie: Film,
  scheduler: CalendarDays,
  timetable: CalendarDays,
  cold_storage: Warehouse,
  chat: MessageCircle,
  spotify: Music,
  todo: ListTodo,
  utkarshweb: ShoppingBag,
  hover: Sparkles,
  agentlab: Workflow,
  portfolio: Code2,
};

const accentClasses = {
  cyan: "text-cyan-200 border-cyan-300/20 bg-cyan-300/10",
  violet: "text-violet-200 border-violet-300/20 bg-violet-300/10",
  amber: "text-amber-100 border-amber-200/20 bg-amber-200/10",
  emerald: "text-emerald-200 border-emerald-300/20 bg-emerald-300/10",
};

export default function Projects() {
  const [showSimulator, setShowSimulator] = useState(false);
  const simulatorRef = useRef(null);

  useEffect(() => {
    if (showSimulator && simulatorRef.current) {
      simulatorRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [showSimulator]);

  return (
    <section id="projects" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase text-cyan-300">Case Studies</p>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Featured Projects</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
          Creating modular, responsive solutions built with performance and clean code in mind.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {projects.map((project) => {
          const Icon = projectIcons[project.id] ?? Code2;
          const accent = accentClasses[project.accent] ?? accentClasses.cyan;

          return (
            <article key={project.id} className="interactive-card flex min-h-[340px] flex-col justify-between rounded-lg p-5">
              <div>
                <div className="mb-5 overflow-hidden rounded-md border border-white/10 bg-black/20">
                  {project.image ? (
                    <img src={project.image} alt={`${project.title} preview`} className="h-36 w-full object-cover" />
                  ) : (
                    <div className="grid h-36 place-items-center bg-[linear-gradient(135deg,rgba(0,242,254,0.12),rgba(255,184,108,0.08))] px-4 text-center">
                      <div>
                        <div className="text-sm font-extrabold text-white">{project.title}</div>
                        <div className="mt-2 font-mono text-xs font-semibold text-slate-400">{project.stack}</div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-md border ${accent}`}>
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className={`rounded-md border px-2.5 py-1 font-mono text-xs font-semibold ${accent}`}>{project.stack}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{project.description}</p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                {project.id === "engiworld" ? (
                  <button
                    type="button"
                    onClick={() => setShowSimulator((current) => !current)}
                    className="icon-button min-h-0 bg-cyan-300 px-4 py-2 text-xs text-black hover:bg-cyan-200"
                  >
                    <Play size={14} aria-hidden="true" />
                    {showSimulator ? "Hide Flow" : project.action}
                  </button>
                ) : (
                  <span className="text-xs font-bold uppercase text-slate-500">{project.detail}</span>
                )}

                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-button min-h-0 bg-white/[0.04] px-3 py-2 text-xs text-slate-300"
                    aria-label={`${project.title} repository`}
                  >
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {showSimulator && (
        <div ref={simulatorRef} className="mt-8">
          <EngiWorldSimulator />
        </div>
      )}
    </section>
  );
}
