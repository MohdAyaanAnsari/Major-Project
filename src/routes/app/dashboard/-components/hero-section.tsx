// import { Wallet } from "lucide-react";
// import { Link } from "@tanstack/react-router";
import { useNavigate } from "@tanstack/react-router";
import { useLayoutEffect, useState } from "react";
import { getProfile } from "@/api/profile";
// import { Wallet } from "lucide-react";

export default function HeroSection() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  // const [totalGold, setTotalGold] = useState("0");
  const [totalPoints, setTotalPoints] = useState(0);
  const [totalSavings, setTotalSavings] = useState(0);

  useLayoutEffect(() => {
    const load = async () => {
      const profile = await getProfile();

      const points = parseFloat(String(profile.wallet.total_points));

      setName(profile.user.username);
      setTotalSavings(profile.wallet.total_wealth);
      setTotalPoints(points);
    };
    load();
  }, []);

  return (
    <div className="p-4 w-full text-white font-sans relative">
      {/* Welcome Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-[#F0ABFC]/70 uppercase tracking-widest">
            Welcome back
          </span>
          <div className="text-xl flex flex-wrap gap-1 font-black">
            Hello, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] to-[#E879F9]">{name}</span>
          </div>
        </div>
      </div>

      {/* Main Glass Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#2D1B4E]/90 via-[#4A1E6D]/80 to-[#6B21A8]/60 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-8 border border-white/20 shadow-[0_20px_50px_rgba(45,27,78,0.5)] group">
        
        {/* Ambient Glow Orbs */}
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F472B6]/25 rounded-full blur-3xl pointer-events-none group-hover:bg-[#F472B6]/40 transition-all duration-700" />
        <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-[#9333EA]/35 rounded-full blur-3xl pointer-events-none group-hover:bg-[#A855F7]/55 transition-all duration-700" />

        <div className="flex justify-between items-center mb-8 relative z-10">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
            <div className="h-2 w-2 bg-[#4ADE80] rounded-full shadow-[0_0_10px_#4ADE80]" />
            <span className="text-[11px] text-[#E9D5FF] font-black tracking-widest uppercase">
              Total Points: {totalPoints}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-end relative z-10">
          <div className="space-y-1">
            <p className="text-[10px] font-extrabold text-[#F0ABFC] uppercase tracking-widest opacity-90">
              Total Savings
            </p>
            <div className="text-3xl md:text-5xl font-black tracking-tighter text-white drop-shadow-md">
              ₹{totalSavings}
            </div>
            {/* <p className="text-xs font-bold text-amber-400/80">
              {totalGold}gm in 24K Gold
            </p> */}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-6">
        <button
          onClick={() => navigate({ to: "/app/profile/portfolio" })}
          className="flex-1 cursor-pointer py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-xs font-black uppercase tracking-widest hover:bg-white/20 text-white transition-all active:scale-95 shadow-lg"
        >
          View Portfolio
        </button>
        <button
          onClick={() => navigate({ to: "/app/saving/selection" })}
          className="flex-1 cursor-pointer py-4 rounded-2xl bg-gradient-to-r from-[#FFE066] via-[#FFC527] to-[#FFB703] hover:brightness-110 text-[#1F1200] text-xs font-black uppercase tracking-widest shadow-[0_10px_25px_rgba(255,183,3,0.35)] hover:shadow-[0_12px_30px_rgba(255,183,3,0.5)] active:scale-95 transition-all"
        >
          Start Saving
        </button>
      </div>
    </div>
  );
}