import { useMemo, useState } from "react";
import { Check, Copy, FileText, Github, Linkedin, Link2, Mail } from "lucide-react";
import { profile } from "../data/portfolio.js";

function copyText(value) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(value);
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  document.execCommand("copy");
  document.body.removeChild(textArea);
  return Promise.resolve();
}

export default function Contact() {
  const [copied, setCopied] = useState("");

  const portfolioUrl = useMemo(() => {
    if (typeof window === "undefined") return "http://localhost:5173";
    return window.location.href;
  }, []);

  const actions = [
    {
      id: "email",
      label: "Email",
      value: "Copy email",
      icon: Mail,
      onClick: () => copyText(profile.email).then(() => setCopied("email")),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: profile.linkedin ? "Visit profile" : "linkedin.com/in/utkarsh-sutar-6254572a2",
      icon: Linkedin,
      href: profile.linkedin || "",
    },
    {
      id: "github",
      label: "GitHub",
      value: "MrUtkarshsutar",
      icon: Github,
      href: profile.github,
    },
    {
      id: "portfolio",
      label: "Portfolio",
      value: "http://127.0.0.1:5173/",
      icon: Link2,
      onClick: () => copyText(portfolioUrl).then(() => setCopied("portfolio")),
    },
    {
      id: "resume",
      label: "Resume",
      value: "Add PDF later",
      icon: FileText,
    },
  ];

  const handleAction = (action) => {
    if (action.onClick) {
      action.onClick();
      window.setTimeout(() => setCopied(""), 1800);
    }
  };

  return (
    <section id="contact" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase text-cyan-300">Let&apos;s Connect</p>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Get in Touch</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
          I&apos;m always looking to connect with developers, teams, and technology opportunities.
        </p>
      </div>

      <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {actions.map((action) => {
          const Icon = action.icon;
          const isCopied = copied === action.id;
          const content = (
            <>
              <span className="grid h-11 w-11 place-items-center rounded-md border border-cyan-300/20 bg-cyan-300/10 text-cyan-200">
                <Icon size={21} aria-hidden="true" />
              </span>
              <span className="mt-3 text-xs font-bold uppercase text-slate-500">{action.label}</span>
              <span className="mt-1 flex items-center justify-center gap-1 text-sm font-bold text-slate-200">
                {isCopied ? (
                  <>
                    <Check size={15} className="text-emerald-300" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    {action.onClick && <Copy size={14} aria-hidden="true" />}
                    {action.value}
                  </>
                )}
              </span>
            </>
          );

          if (action.href) {
            return (
              <a
                key={action.id}
                href={action.href}
                target="_blank"
                rel="noreferrer"
                className="interactive-card flex min-h-[148px] flex-col items-center justify-center rounded-lg p-4 text-center"
              >
                {content}
              </a>
            );
          }

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => handleAction(action)}
              disabled={!action.onClick}
              className={`interactive-card flex min-h-[148px] flex-col items-center justify-center rounded-lg p-4 text-center ${
                action.onClick ? "" : "cursor-not-allowed opacity-70"
              }`}
            >
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}
