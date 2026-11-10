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
      <div className="flex justify-between items-center mb-6">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-gray-500 tracking-widest">
            Welcome back
          </span>
          <div className="text-xl flex flex-wrap gap-1 font-black">
            Hello,<span className="text-[#C084FC]">{name}</span>
          </div>
        </div>
      </div>

      <div className="bg-linear-to-br from-[#3A2A5E] to-[#4B3774] rounded-4xl p-6 md:p-8 border border-white/5 shadow-2xl relative overflow-hidden group">

        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-1">
            <div className="h-1.5 w-1.5 bg-green-500 rounded-full" />
            <span className="text-[11px] text-gray-200 font-black tracking-widest">
              Total Points: {totalPoints}
            </span>
          </div>
        </div>

        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[10px] font-black text-purple-300/40  tracking-widest">
              Total Savings
            </p>
            <div className="text-3xl md:text-5xl font-black tracking-tighter text-white">
              ₹{totalSavings}
            </div>
            {/* <p className="text-xs font-bold text-amber-400/80">
              {totalGold}gm in 24K Gold
            </p> */}
          </div>
          {/* <div className="flex gap-2 flex-col justify-center items-center">
          <Link to="/app/profile/portfolio" className="p-2 bg-linear-to-br from-yellow-400 to-yellow-200 rounded-2xl border text-[#1F1B0F] border-white/10 
                backdrop-blur-md uppercase text-xs md:textsm
                shadow-[0_0_40px_-10px_rgba(16,185,129,0.3)]">
             View Portfolio
          </Link>
          </div> */}
        </div>
      </div>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => navigate({ to: "/app/profile/portfolio" })}
          className="flex-1 cursor-pointer py-4 rounded-2xl border border-white/10 bg-white/5 text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95"
        >
          View Portfolio
        </button>
        <button
          onClick={() => navigate({ to: "/app/saving/selection" })}
          className="flex-1 cursor-pointer py-4 rounded-2xl bg-yellow-400 text-[#1F1B0F] text-xs font-black uppercase tracking-widest shadow-xl hover:brightness-110 active:scale-95 transition-all"
        >
          Start Saving
        </button>
        {/* <button
          onClick={() => navigate({ to: "/app/saving/daily-saving" })}
          className="flex-1 cursor-pointer py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-xs font-black uppercase tracking-widest shadow-xl hover:brightness-110 active:scale-95 transition-all"
        >
          Start Savings
        </button> */}
      </div>
    </div>
  );
}
