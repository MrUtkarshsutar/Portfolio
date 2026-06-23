import { useEffect, useMemo, useState } from "react";
import { Check, Download, RotateCcw } from "lucide-react";

const steps = ["Year", "Dept", "Resource", "Download"];

const optionsByStep = {
  1: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
  2: ["Computer Science", "Information Tech", "Electronics", "Mechanical"],
  3: ["Syllabus PDF", "Previous Year Papers", "Lecture Notes"],
};

const emptyState = {
  step: 1,
  year: "",
  department: "",
  resource: "",
};

export default function EngiWorldSimulator() {
  const [state, setState] = useState(emptyState);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (state.step !== 4 || progress >= 100) return undefined;

    const timer = window.setInterval(() => {
      setProgress((current) => Math.min(current + 11, 100));
    }, 140);

    return () => window.clearInterval(timer);
  }, [progress, state.step]);

  const currentOptions = optionsByStep[state.step] ?? [];
  const isComplete = state.step === 4 && progress >= 100;

  const currentLabel = useMemo(() => {
    if (state.step === 1) return "Select academic year";
    if (state.step === 2) return "Select branch department";
    if (state.step === 3) return "Select resource type";
    return isComplete ? "Download completed" : "Simulating material download";
  }, [isComplete, state.step]);

  const chooseOption = (value) => {
    if (state.step === 1) {
      setState((current) => ({ ...current, year: value, step: 2 }));
    }
    if (state.step === 2) {
      setState((current) => ({ ...current, department: value, step: 3 }));
    }
    if (state.step === 3) {
      setProgress(0);
      setState((current) => ({ ...current, resource: value, step: 4 }));
    }
  };

  const restart = () => {
    setProgress(0);
    setState(emptyState);
  };

  return (
    <div className="glass mx-auto w-full max-w-3xl rounded-lg p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-bold uppercase text-cyan-300">EngiWorld Flow</p>
          <h3 className="mt-1 text-xl font-bold text-white">Resource download simulator</h3>
        </div>
        <button type="button" onClick={restart} className="icon-button bg-white/[0.04] text-xs text-slate-300">
          <RotateCcw size={15} aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="mx-auto mt-7 flex max-w-lg items-center justify-between gap-3 text-[11px] font-bold text-slate-500">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCurrent = stepNumber === state.step;
          const isDone = stepNumber < state.step || isComplete;

          return (
            <div key={step} className="flex flex-1 items-center gap-3 last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`grid h-8 w-8 place-items-center rounded-full border-2 ${
                    isDone
                      ? "border-cyan-300 bg-cyan-300/15 text-cyan-200"
                      : isCurrent
                        ? "border-amber-200 bg-amber-200/10 text-amber-100"
                        : "border-white/15 text-slate-500"
                  }`}
                >
                  {isDone ? <Check size={15} aria-hidden="true" /> : stepNumber}
                </span>
                <span>{step}</span>
              </div>
              {index < steps.length - 1 && <span className="h-0.5 flex-1 bg-white/10" aria-hidden="true" />}
            </div>
          );
        })}
      </div>

      <div className="panel mt-7 grid min-h-[230px] place-items-center rounded-lg p-6 text-center">
        <div className="w-full max-w-md">
          <h4 className="text-lg font-bold text-white">{currentLabel}</h4>

          {state.step < 4 && (
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {currentOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => chooseOption(option)}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-bold text-slate-300 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {state.step === 4 && !isComplete && (
            <div className="mt-6">
              <p className="font-mono text-xs font-semibold text-cyan-200">
                Downloading {state.resource}... {progress}%
              </p>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-amber-200" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {isComplete && (
            <div className="mt-6">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/15 text-emerald-300">
                <Download size={22} aria-hidden="true" />
              </div>
              <div className="mt-5 grid gap-2 rounded-lg border border-white/10 bg-black/20 p-4 text-left text-sm text-slate-400">
                <div>
                  <span className="font-semibold text-white">Resource:</span> {state.resource}
                </div>
                <div>
                  <span className="font-semibold text-white">Department:</span> {state.department}
                </div>
                <div>
                  <span className="font-semibold text-white">Curriculum:</span> {state.year}
                </div>
              </div>
              <button type="button" onClick={restart} className="icon-button mt-5 bg-cyan-300 text-sm text-black hover:bg-cyan-200">
                <RotateCcw size={16} aria-hidden="true" />
                Restart
              </button>
            </div>
          )}

          {state.step > 1 && state.step < 4 && (
            <p className="mt-5 text-xs font-semibold text-slate-500">
              {[state.year, state.department].filter(Boolean).join(" / ")}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
