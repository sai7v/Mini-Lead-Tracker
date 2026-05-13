import { LEAD_STAGES, STAGE_COLORS } from "../constants/stages";
import type { LeadStage } from "../types/lead";

interface StageCountersProps {
  counts: Record<LeadStage | "All", number>;
  activeFilter: LeadStage | "All";
  onFilterChange: (stage: LeadStage | "All") => void;
}

export default function StageCounters({ counts, activeFilter, onFilterChange }: StageCountersProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {/* All counter */}
      <button
        onClick={() => onFilterChange("All")}
        className={`group relative overflow-hidden rounded-xl border p-4 transition-all duration-300 cursor-pointer
          ${activeFilter === "All"
            ? "border-white/20 bg-white/10 shadow-lg shadow-white/5 scale-[1.02]"
            : "border-white/5 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/10"
          }`}
      >
        <div className="flex flex-col items-center gap-1.5">
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">All</span>
          <span className={`text-2xl font-bold tabular-nums ${activeFilter === "All" ? "text-white" : "text-zinc-300"}`}>
            {counts.All}
          </span>
        </div>
        {activeFilter === "All" && (
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-8 bg-white/60 rounded-full" />
        )}
      </button>

      {/* Stage counters */}
      {LEAD_STAGES.map((stage) => {
        const colors = STAGE_COLORS[stage];
        const isActive = activeFilter === stage;

        return (
          <button
            key={stage}
            onClick={() => onFilterChange(stage)}
            className={`group relative overflow-hidden rounded-xl border p-4 transition-all duration-300 cursor-pointer
              ${isActive
                ? `${colors.border} ${colors.bg} shadow-lg scale-[1.02]`
                : "border-white/5 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/10"
              }`}
          >
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${colors.dot} ${isActive ? "animate-pulse" : "opacity-50"}`} />
                <span className={`text-xs font-medium uppercase tracking-wider ${isActive ? colors.text : "text-zinc-400"}`}>
                  {stage}
                </span>
              </div>
              <span className={`text-2xl font-bold tabular-nums ${isActive ? colors.text : "text-zinc-300"}`}>
                {counts[stage]}
              </span>
            </div>
            {isActive && (
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-8 rounded-full ${colors.dot}`} />
            )}
          </button>
        );
      })}
    </div>
  );
}
