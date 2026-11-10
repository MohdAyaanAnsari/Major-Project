import { useState, useRef, useEffect } from "react";
import { Pause, Play, Flame, Square, Edit } from "lucide-react";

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
  onPause,
  onResume,
  onStop,
  activeSipAmount,
  weekStreak,
}: WeeklyActiveProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isPaused = sipStatus === "PAUSED";

  // Handle clicking outside to close the menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="space-y-6 lg:space-y-8 animate-in slide-in-from-left duration-700">
      <div
        className={`bg-white/5 border transition-all rounded-4xl p-2 relative overflow-visible ${
          isPaused ? "border-white/5 grayscale-[0.5]" : "border-white/10"
        }`}
      >
        <div className="relative z-10 p-8 lg:p-14 flex flex-col md:flex-row justify-between md:items-end gap-8">
          
          {/* --- Absolute Menu Container (Top Right) --- */}
          <div className="absolute top-0 right-0">
            <div className="flex items-center gap-2">
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="group flex items-center gap-2 mr-3 text-[#C084FC] rounded-xl font-black uppercase text-xs lg:text-sm hover:text-white transition-all active:scale-95 cursor-pointer"
                >
                  <Edit size={25} className="transition-transform" />
                </button>

                {/* Dropdown Menu Wrapper */}
                <div
                  className={`absolute right-0 mt-3 z-50 origin-top-left transition-all duration-300 ease-out ${
                    isMenuOpen
                      ? "opacity-100 scale-100 translate-y-0"
                      : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="bg-[#3A2A5E] border border-white/10 p-4 rounded-2xl shadow-2xl flex gap-3 min-w-[240px]">
                    {sipStatus === "ACTIVE" ? (
                      <button
                        onClick={() => { onPause(); setIsMenuOpen(false); }}
                        className="px-6 lg:px-8 cursor-pointer py-3 bg-white text-indigo-950 rounded-xl font-black uppercase text-xs hover:bg-gray-200 transition-colors flex items-center gap-2"
                      >
                        <Pause size={14} /> Pause
                      </button>
                    ) : (
                      <button
                        onClick={() => { onResume(); setIsMenuOpen(false); }}
                        disabled={sipStatus === "STOPPED"}
                        className="px-6 lg:px-8 py-3 cursor-pointer bg-[#4B3774] text-white rounded-xl font-black uppercase text-xs hover:bg-[#7C5CC4] transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Play size={14} />
                        {sipStatus === "STOPPED" ? "Stopping..." : "Resume"}
                      </button>
                    )}

                    <button
                      onClick={() => { onStop(); setIsMenuOpen(false); }}
                      disabled={sipStatus === "STOPPED"}
                      className="px-6 lg:px-8 cursor-pointer py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl font-black uppercase text-xs disabled:opacity-30 hover:bg-red-500/20 transition-colors flex items-center gap-2"
                    >
                      <Square size={14} /> Stop
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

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