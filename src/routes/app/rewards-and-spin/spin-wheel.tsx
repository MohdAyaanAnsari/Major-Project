import { useLayoutEffect, useState, useEffect } from "react";
import { Trophy, Info, X, ArrowLeft, Loader2, Lock } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { fetchRewards, claimSpinReward, Reward } from "@/api/spin";

export const Route = createFileRoute("/app/rewards-and-spin/spin-wheel")({
  component: SpinWheel,
});

function SpinWheel() {
  const canRender = useAuthGuard();
  const [prizes, setPrizes] = useState<Reward[]>([]);
  const [loading, setLoading] = useState(true);
  const [spinning, setSpinning] = useState(false);
  const [selectedPrize, setSelectedPrize] = useState<Reward | null>(null);
  const [showLimitPopup, setShowLimitPopup] = useState(false); 
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const getWheelData = async () => {
      try {
        const data = await fetchRewards();
        setPrizes(data);
      } catch (error) {
        console.error("Failed to load rewards:", error);
      } finally {
        setLoading(false);
      }
    };
    getWheelData();
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const spin = async () => {
    if (spinning || prizes.length === 0) return;

    try {
      const result = await claimSpinReward();
      const winningReward = result.reward;
      const prizeIndex = prizes.findIndex((p) => p.id === winningReward.id);

      if (prizeIndex === -1) throw new Error("Reward mismatch");

      setSpinning(true);
      setSelectedPrize(null);

      const degreePerPrize = 360 / prizes.length;
      const totalSpins = 10;
      const currentFullRotations = Math.floor(rotation / 360);
      const nextTargetRotation = (currentFullRotations + totalSpins) * 360;

      const sectorCenter = prizeIndex * degreePerPrize + degreePerPrize / 2;
      const finalRotation = nextTargetRotation + (270 - sectorCenter);

      setRotation(finalRotation);

      setTimeout(() => {
        setSpinning(false);
        setSelectedPrize(winningReward);
      }, 5200);

    } catch (error: any) {

      setShowLimitPopup(true);
      setSpinning(false);
    }
  };

  useLayoutEffect(() => {
    document.title = "Spin and Win | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  if (!canRender) return null;
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#3A2A5E]">
      <Loader2 className="w-10 h-10 text-yellow-400 animate-spin" />
    </div>
  );

  return (
    <div className="min-h-screen max-w-7xl text-white m-auto font-sans relative overflow-hidden flex flex-col items-center">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="w-full px-2 md:px-6 py-3 flex items-center justify-between mb-8 z-20 border-b border-white/5">
        <div className="flex items-center gap-4">
          <div onClick={() => window.history.back()} className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <h1 className="text-xl font-black ">Daily Spin</h1>
        </div>
        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-2xl">
          <Trophy className="w-4 h-4 text-yellow-400" />
          <span className="text-[10px] font-black text-yellow-400 ">Rewards</span>
        </div>
      </div>
        <div className="flex flex-col pb-10 items-center gap-12 z-10">
          <div className="text-center space-y-2">
            <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter leading-tight">
              Your <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-100 to-yellow-400">Daily Luck</span>
            </h2>
            <p className="text-gray-400 text-xs font-medium tracking-wide">Spin the circle to unlock premium rewards.</p>
          </div>

          {/* The Wheel Container */}
          <div className="relative">
            <div className="absolute inset-[-15px] rounded-full border border-amber-500/20 bg-amber-500/5 blur-md" />

            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-linear-to-b from-yellow-100 via-yellow-300 to-yellow-500 shadow-[0_0_40px_rgba(245,158,11,0.2)]">
              <div className="w-full h-full rounded-full bg-[#3A2A5E] overflow-hidden relative border border-white/10">
                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full transition-transform duration-5200 cubic-bezier(0.15, 0, 0.15, 1)"
                  style={{ transform: `rotate(${rotation}deg)` }}
                >
                  {prizes.map((prize, i) => {
                    const degreePerPrize = 360 / prizes.length;
                    const startAngle = degreePerPrize * i;
                    const endAngle = startAngle + degreePerPrize;
                    const radius = 100;

                    const x1 = 100 + radius * Math.cos((Math.PI * startAngle) / 180);
                    const y1 = 100 + radius * Math.sin((Math.PI * startAngle) / 180);
                    const x2 = 100 + radius * Math.cos((Math.PI * endAngle) / 180);
                    const y2 = 100 + radius * Math.sin((Math.PI * endAngle) / 180);

                    const midAngle = (startAngle + endAngle) / 2;
                    const imageRadius = 65;
                    const imgX = 100 + imageRadius * Math.cos((Math.PI * midAngle) / 180);
                    const imgY = 100 + imageRadius * Math.sin((Math.PI * midAngle) / 180);

                    return (
                      <g key={prize.id || i}>
                        <path
                          d={`M100,100 L${x1},${y1} A${radius},${radius} 0 0 1 ${x2},${y2} Z`}
                          fill={i % 2 === 0 ? "#3A2A5E" : "#4B3774"}
                          className="stroke-white/10 stroke-[0.5]"
                        />
                        <image
                          href={prize.image}
                          x={imgX - 12}
                          y={imgY - 12}
                          width="24"
                          height="24"
                          preserveAspectRatio="xMidYMid meet"
                          style={{
                            transform: `rotate(${midAngle + 90}deg)`,
                            transformOrigin: `${imgX}px ${imgY}px`
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-50">
                <div className="w-6 h-10 bg-linear-to-b from-white to-yellow-500 shadow-xl" style={{ clipPath: "polygon(0% 0%, 100% 0%, 50% 100%)" }} />
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-linear-to-br from-yellow-100 to-yellow-500 rounded-full z-20 p-0.5 shadow-2xl">
                <div className="w-full h-full rounded-full bg-[#3A2A5E] flex items-center justify-center">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-[0_0_10px_#fbbf24]" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="w-full max-w-sm flex flex-col items-center gap-4">
            <button
              onClick={spin}
              disabled={spinning || prizes.length === 0}
              className={`w-full cursor-pointer py-5 md:py-0 rounded-[2.5rem] font-black uppercase tracking-[0.25em] text-[11px] transition-all duration-500 shadow-lg ${spinning
                  ? "bg-white/5 text-gray-600 cursor-not-allowed"
                  : "bg-linear-to-r from-yellow-100 via-yellow-300 to-yellow-500 text-[#1F1B0F] hover:scale-105 active:scale-95"
                }`}
            >
              {spinning ? "Processing Luck..." : "Spin To Win Reward"}
            </button>
            <div className="flex items-center gap-2 opacity-50">
              <Info className="w-3 h-3" />
              <span className="text-[8px] font-black tracking-widest">One spin allowed per day</span>
            </div>
          </div>
        </div>

        {/* Winning Result Popup */}
        {selectedPrize && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-xl animate-in fade-in duration-300">
            <div className="bg-[#3A2A5E] border border-amber-500/30 p-10 rounded-[3.5rem] text-center relative max-w-xs w-full shadow-2xl animate-in zoom-in-95">
              <button onClick={() => setSelectedPrize(null)} className="absolute top-6 right-6 p-2 bg-white/5 rounded-full hover:bg-white/10">
                <X className="w-4 h-4 text-gray-400" />
              </button>
              <div className="relative w-24 h-24 mx-auto mb-4">
                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full" />
                <img src={selectedPrize.image} alt={selectedPrize.label} className="w-full h-full object-contain relative z-10" />
              </div>
              <p className="text-[9px] font-black uppercase tracking-[0.4em] text-yellow-400 mb-1">You Won</p>
              <h3 className="text-3xl font-black italic uppercase text-white mb-8">{selectedPrize.label}</h3>
              <button onClick={() => setSelectedPrize(null)} className="w-full py-4 bg-yellow-400/10 text-yellow-400 rounded-2xl font-black uppercase text-[9px] border border-amber-500/20">Confirm & Close</button>
            </div>
          </div>
        )}

        {/* NEW: Limit Reached / Error Popup */}
        {showLimitPopup && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-[#3A2A5E] border border-red-500/20 p-8 rounded-[2.5rem] text-center relative max-w-[320px] w-full shadow-[0_0_50px_rgba(239,68,68,0.15)] animate-in zoom-in-95">
              <button onClick={() => setShowLimitPopup(false)} className="cursor-pointer absolute top-5 right-5 py-2 px-4 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                <X className="w-4 h-4 text-gray-500" />
              </button>

              <div className="w-16 h-16 bg-linear-to-b from-red-500/20 to-transparent rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-3">
                <Lock className="w-8 h-8 text-red-500" />
              </div>

              <h3 className="text-2xl font-black italic uppercase text-white mb-2 leading-tight">Wait for <span className="text-red-500">Tomorrow!</span></h3>
              <p className="text-gray-400 text-[11px] font-medium leading-relaxed mb-8 px-2 uppercase tracking-tight">
                You've already tested your luck today. Come back in 24 hours for another chance at the jackpot!
              </p>

              <button
                onClick={() => setShowLimitPopup(false)}
                className="w-full py-4 bg-linear-to-r from-gray-800 to-red-900 text-white rounded-xl font-black uppercase text-[10px] tracking-widest border border-white/5 cursor-pointer hover:border-white/20 transition-all"
              >
                Got it
              </button>
            </div>
          </div>
        )}
    </div>
  );
}