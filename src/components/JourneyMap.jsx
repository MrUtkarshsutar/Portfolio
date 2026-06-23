import { useState } from "react";
import { Map, MousePointer2 } from "lucide-react";
import { journey } from "../data/portfolio.js";

export default function JourneyMap() {
  const [activeId, setActiveId] = useState(journey[0].id);
  const activeItem = journey.find((item) => item.id === activeId) ?? journey[0];
  const activeIndex = journey.findIndex((item) => item.id === activeId);
  const progress = journey.length > 1 ? (activeIndex / (journey.length - 1)) * 100 : 0;

  return (
    <div id="journey" className="glass scroll-mt-28 rounded-lg p-6 sm:p-7 md:col-span-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase text-cyan-300">
            <Map size={15} aria-hidden="true" />
            Journey Map
          </div>
          <h3 className="mt-2 text-xl font-bold text-white">Learning path and milestones</h3>
        </div>
        <MousePointer2 className="text-slate-500" size={18} aria-hidden="true" />
      </div>

      <div className="relative my-8 flex flex-col items-center justify-between gap-5 sm:flex-row sm:gap-4">
        <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 overflow-hidden bg-white/10 sm:left-0 sm:top-1/2 sm:h-0.5 sm:w-full sm:-translate-y-1/2 sm:translate-x-0">
          <div
            className="w-full bg-gradient-to-b from-cyan-300 to-amber-200 transition-all duration-300 sm:hidden"
            style={{ height: `${progress}%` }}
          />
          <div
            className="hidden h-full bg-gradient-to-r from-cyan-300 to-amber-200 transition-all duration-300 sm:block"
            style={{ width: `${progress}%` }}
          />
        </div>

        {journey.map((item, index) => {
          const isActive = item.id === activeId;
          const isPast = index <= activeIndex;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveId(item.id)}
              className={`relative z-10 grid h-12 w-12 place-items-center rounded-full border-2 text-sm font-extrabold transition ${
                isActive
                  ? "border-cyan-300 bg-cyan-300/15 text-white shadow-cyan"
                  : isPast
                    ? "border-cyan-300/40 bg-[#10141d] text-cyan-100"
                    : "border-white/15 bg-[#10141d] text-slate-400 hover:border-amber-200/50 hover:text-white"
              }`}
              aria-pressed={isActive}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="panel min-h-[140px] rounded-lg p-5">
        <h4 className="flex items-center gap-2 text-base font-bold text-cyan-200">
          <span className="h-2 w-2 rounded-full bg-cyan-300" aria-hidden="true" />
          {activeItem.title}
        </h4>
        <p className="mt-3 text-sm leading-6 text-slate-400">{activeItem.description}</p>
      </div>
    </div>
  );
}
