import { GitCommitHorizontal, GitFork, Github, Star } from "lucide-react";
import { githubStats, repositories } from "../data/portfolio.js";

const shades = ["bg-[#161b22]", "bg-[#0e4429]", "bg-[#006d32]", "bg-[#26a641]", "bg-[#39d353]"];

function contributionLevel(week, day) {
  if (week === 12 || week === 13 || week === 34) return 0;

  const weekdayBoost = day > 0 && day < 6 ? 1 : 0;
  const projectSprint = (week >= 20 && week <= 22) || (week >= 44 && week <= 46) ? 1 : 0;
  const raw = (week * 7 + day * 3 + weekdayBoost * 5 + projectSprint * 8) % 11;

  if (raw > 9) return 4;
  if (raw > 6) return 3;
  if (raw > 3) return 2;
  if (raw > 1) return 1;
  return 0;
}

const contributionWeeks = Array.from({ length: 53 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => contributionLevel(week, day)),
);

export default function GitHubActivity() {
  return (
    <section id="github" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase text-cyan-300">Open Source</p>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">GitHub Activity Dashboard</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
          A simulated view of commit frequency, contribution consistency, and active repositories.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {githubStats.map((stat) => (
          <article key={stat.label} className="panel rounded-lg p-5">
            <span className="text-xs font-bold uppercase text-slate-500">{stat.label}</span>
            <div className={`mt-2 text-3xl font-extrabold ${stat.accent ?? "text-white"}`}>{stat.value}</div>
          </article>
        ))}
      </div>

      <div className="panel mt-6 rounded-lg p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-slate-500">
          <span>Contribution Graph (Simulated)</span>
          <div className="flex items-center gap-1">
            <span>Less</span>
            {shades.map((shade) => (
              <span key={shade} className={`h-2.5 w-2.5 rounded-sm ${shade}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="mt-4 max-w-full overflow-x-auto rounded-md border border-white/10 bg-black/20 p-4">
          <div className="grid min-w-[720px] grid-flow-col gap-1">
            {contributionWeeks.map((week, weekIndex) => (
              <div key={`week-${weekIndex}`} className="grid grid-rows-7 gap-1">
                {week.map((level, dayIndex) => (
                  <span
                    key={`${weekIndex}-${dayIndex}`}
                    className={`git-day ${shades[level]}`}
                    title={`Week ${weekIndex + 1}, day ${dayIndex + 1}: ${level * 2} contributions`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {repositories.map((repo) => (
          <article key={repo.name} className="interactive-card rounded-lg p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-base font-bold text-white transition hover:text-cyan-200"
                >
                  <Github size={18} aria-hidden="true" />
                  {repo.name}
                </a>
                <p className="mt-3 text-sm leading-6 text-slate-400">{repo.description}</p>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs font-semibold text-slate-400">
                {repo.language}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 font-mono text-[11px] font-semibold text-slate-500">
              <span className="flex items-center gap-1">
                <Star size={13} aria-hidden="true" />
                {repo.stars} stars
              </span>
              <span className="flex items-center gap-1">
                <GitFork size={13} aria-hidden="true" />
                {repo.forks} forks
              </span>
              <span className={`flex items-center gap-1 ${repo.accent}`}>
                <GitCommitHorizontal size={13} aria-hidden="true" />
                {repo.commits}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
