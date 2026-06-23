import { useState } from "react";
import { Menu, Terminal, X } from "lucide-react";
import Hero from "./components/Hero.jsx";
import DeveloperTerminal from "./components/DeveloperTerminal.jsx";
import JourneyMap from "./components/JourneyMap.jsx";
import SkillsTimeline from "./components/SkillsTimeline.jsx";
import Projects from "./components/Projects.jsx";
import GitHubActivity from "./components/GitHubActivity.jsx";
import Contact from "./components/Contact.jsx";
import { about, navLinks, philosophy } from "./data/portfolio.js";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="glass fixed left-0 top-0 z-50 w-full border-x-0 border-t-0 px-5 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <a
            href="#hero"
            className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-amber-200"
            aria-label="Utkarsh Sutar home"
          >
            &lt;Utkarsh.S /&gt;
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition hover:text-cyan-300">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#terminal-section"
              className="icon-button hidden bg-white/[0.04] text-xs text-cyan-200 hover:border-cyan-300/40 hover:bg-cyan-300/10 sm:inline-flex"
            >
              <Terminal size={15} aria-hidden="true" />
              Terminal
            </a>
            <button
              type="button"
              className="icon-button bg-white/[0.04] text-slate-300 hover:text-white md:hidden"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-ink/95 px-6 py-6 backdrop-blur-lg md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white">&lt;Utkarsh.S /&gt;</span>
            <button type="button" className="icon-button bg-white/[0.05]" onClick={closeMenu} aria-label="Close navigation">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-6 text-2xl font-bold text-slate-200">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu} className="transition hover:text-cyan-300">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}

function AboutSection() {
  return (
    <section id="about" className="scroll-mt-28">
      <div className="grid gap-10 md:grid-cols-5 md:items-start">
        <div className="md:col-span-2">
          <p className="text-xs font-bold uppercase text-cyan-300">{about.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">{about.title}</h2>
          <div className="mt-6 space-y-4 text-base leading-7 text-slate-400">
            {about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <JourneyMap />
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      {philosophy.map((item) => (
        <article key={item.title} className="interactive-card rounded-lg p-6">
          <h3 className="border-b border-white/10 pb-3 text-lg font-bold text-white">{item.title}</h3>
          {item.body && (
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-400">
              {item.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
          {item.points && (
            <div className="mt-5 grid grid-cols-1 gap-3 text-sm font-semibold text-slate-300 sm:grid-cols-2">
              {item.points.map((point) => (
                <div key={point} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-5 pb-16 pt-28 sm:px-6">
        <Hero />
        <DeveloperTerminal />
        <AboutSection />
        <SkillsTimeline />
        <Projects />
        <GitHubActivity />
        <PhilosophySection />
        <Contact />
      </main>
      <footer className="border-t border-white/10 bg-black/20 px-5 py-8 text-center text-xs font-semibold text-slate-500">
        <p>Copyright 2026 Utkarsh Sutar. Built with React, Tailwind CSS, and JavaScript.</p>
        <p className="mt-2">Building solutions today while learning technologies for tomorrow.</p>
      </footer>
    </div>
  );
}
