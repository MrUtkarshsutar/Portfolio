import { useEffect, useRef, useState } from "react";
import { CornerDownLeft, Terminal } from "lucide-react";
import { terminalCommands } from "../data/portfolio.js";

const initialMessages = [
  {
    type: "system",
    lines: ["Welcome to Utkarsh's Developer Console [Version 2.0.0]", "Run help to list available commands."],
  },
];

const quickCommands = ["whoami", "skills", "projects", "journey", "clear"];

function TerminalResponse({ command }) {
  const response = terminalCommands[command];

  if (!response) {
    return (
      <div className="text-rose-300">
        Command not found: <span className="font-semibold">{command}</span>. Run <span className="text-cyan-300">help</span>.
      </div>
    );
  }

  return (
    <div>
      <div className="font-bold text-cyan-300">{response.title}</div>
      <div className="mt-2 grid gap-1 text-slate-400">
        {response.lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>
  );
}

export default function DeveloperTerminal() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [messages]);

  const runCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setMessages([
        {
          type: "system",
          lines: ["Console output cleared.", "Run help to list available commands."],
        },
      ]);
      setInput("");
      return;
    }

    setMessages((current) => [...current, { type: "command", command }, { type: "response", command }]);
    setInput("");
  };

  const onSubmit = (event) => {
    event.preventDefault();
    runCommand(input);
  };

  return (
    <section id="terminal-section" className="scroll-mt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase text-cyan-300">Interactive Console</p>
        <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">Developer Terminal</h2>
      </div>

      <div className="glass mx-auto mt-8 max-w-4xl overflow-hidden rounded-lg font-mono text-sm">
        <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-3">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-300" />
            <span className="h-3 w-3 rounded-full bg-emerald-300" />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Terminal size={14} aria-hidden="true" />
            guest@utkarsh-sutar:~
          </div>
          <div className="w-12" aria-hidden="true" />
        </div>

        <div ref={bodyRef} className="flex h-[410px] flex-col gap-3 overflow-y-auto bg-[#080a0f]/80 p-5 leading-6 text-slate-300">
          {messages.map((message, index) => {
            if (message.type === "system") {
              return (
                <div key={`${message.type}-${index}`} className="grid gap-1">
                  {message.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  <div className="border-b border-white/10 pb-2" />
                </div>
              );
            }

            if (message.type === "command") {
              return (
                <div key={`${message.type}-${index}`}>
                  <span className="font-semibold text-cyan-300">guest@utkarsh:~$</span>{" "}
                  <span className="text-white">{message.command}</span>
                </div>
              );
            }

            return (
              <div key={`${message.type}-${index}`}>
                <TerminalResponse command={message.command} />
              </div>
            );
          })}
        </div>

        <form onSubmit={onSubmit} className="flex items-center gap-3 border-t border-white/10 bg-black/25 px-5 py-4">
          <span className="hidden select-none font-semibold text-cyan-300 sm:inline">guest@utkarsh:~$</span>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-w-0 flex-1 border-none bg-transparent text-white outline-none placeholder:text-slate-600"
            placeholder="Run a command..."
            autoComplete="off"
          />
          <button type="submit" className="icon-button min-h-0 bg-cyan-300 px-3 py-2 text-black" aria-label="Run terminal command">
            <CornerDownLeft size={16} aria-hidden="true" />
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-black/20 px-5 py-3">
          {quickCommands.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => runCommand(command)}
              className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-bold text-slate-300 transition hover:border-cyan-300/40 hover:text-cyan-200"
            >
              {command}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
