import { Flame } from "lucide-react";

interface WeeklyActiveProps {
  sipStatus: "ACTIVE" | "PAUSED" | "STOPPED";
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  activeSipAmount: number;
  weekStreak: number;
}

export const WeeklyActiveView = ({
  sipStatus,
  activeSipAmount,
  weekStreak,
}: WeeklyActiveProps) => {
  const isPaused = sipStatus === "PAUSED";


  return (
    <div className="space-y-6 lg:space-y-8 animate-in slide-in-from-left duration-700">
      <div
        className={`bg-white/5 border transition-all rounded-4xl p-2 relative overflow-visible ${
          isPaused ? "border-white/5 grayscale-[0.5]" : "border-white/10"
        }`}
      >
        <div className="relative z-10 p-8 lg:p-14 flex flex-col md:flex-row justify-between md:items-end gap-8">

          {/* --- Left Content Area --- */}
          <div className="flex-1 flex flex-col gap-2">
            <span
              className={`px-3 py-1 text-[12px] w-fit font-black rounded-full uppercase tracking-tighter border transition-colors ${
                isPaused
                  ? "bg-gray-500/20 text-gray-400 border-gray-500/20"
                  : "bg-green-500/20 text-green-400 border-green-500/20"
              }`}
            >
              {isPaused ? "SIP Paused" : "SIP Live"}
            </span>
            <p className="text-[#9F7AEA] text-xs lg:text-sm font-black uppercase tracking-[0.3em] mb-2 lg:mb-4 italic">
              Weekly Contribution
            </p>
            <h3
              className={`text-6xl md:text-7xl font-black italic leading-none mb-6 tracking-tighter transition-colors ${
                isPaused ? "text-gray-500" : "text-white"
              }`}
            >
              ₹ {activeSipAmount.toLocaleString()}
            </h3>
          </div>

          {/* --- Right Content Area (Streak) --- */}
          <div className="flex flex-col justify-center items-end gap-2">
            <div className="text-left md:text-right shrink-0">
              <p className="text-gray-500 text-[10px] lg:text-xs font-black uppercase mb-1 lg:mb-2 italic">
                Weekly Streak
              </p>
              <div
                className={`flex items-center md:justify-end gap-2 lg:gap-3 ${
                  isPaused ? "text-gray-600" : "text-orange-500"
                }`}
              >
                <span className="text-5xl lg:text-7xl font-black italic leading-none">
                  {weekStreak}
                </span>
                <Flame className="w-8 h-8 lg:w-12 lg:h-12" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};