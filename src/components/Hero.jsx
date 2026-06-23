import { ArrowDown, Braces, Send } from "lucide-react";
import SkillOrbit from "./SkillOrbit.jsx";
import { profile } from "../data/portfolio.js";

export default function Hero() {
  return (
    <section id="hero" className="grid min-h-[78vh] scroll-mt-28 gap-12 py-4 md:grid-cols-[1.05fr_0.95fr] md:items-center">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-bold text-cyan-200">
          <span className="h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
          {profile.status}
        </div>

        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          Hi, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-amber-200">
            {profile.name}
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">{profile.headline}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {profile.focusTags.map((tag) => (
            <span className="chip" key={tag}>
              <Braces size={14} aria-hidden="true" />
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="icon-button border-cyan-300/20 bg-cyan-300 text-black hover:bg-cyan-200">
            <ArrowDown size={18} aria-hidden="true" />
            View Projects
          </a>
          <a href="#contact" className="icon-button bg-white/[0.04] text-white hover:border-amber-200/40 hover:bg-amber-200/10">
            <Send size={18} aria-hidden="true" />
            Connect
          </a>
        </div>
      </div>

      <div className="flex justify-center md:justify-end">
        <div className="panel rounded-lg p-6">
          <SkillOrbit />
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-semibold text-slate-400">
            <span className="rounded-md bg-white/[0.04] px-2 py-2">React</span>
            <span className="rounded-md bg-white/[0.04] px-2 py-2">Java</span>
            <span className="rounded-md bg-white/[0.04] px-2 py-2">APIs</span>
          </div>
        </div>
      </div>
    </section>
  );
}
