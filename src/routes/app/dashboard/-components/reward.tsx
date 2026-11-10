import { Link } from "@tanstack/react-router";

export default function EarnReward() {
  return (
    <section className="w-full p-4 h-full">
      {/* --- MAIN GLASS CONTAINER --- */}
      <div className="relative overflow-hidden h-full rounded-[2.5rem] p-8 md:p-10 border border-white/20 bg-gradient-to-br from-[#2D1B4E]/80 via-[#4A1E6D]/60 to-[#6B21A8]/40 backdrop-blur-xl shadow-[0_20px_50px_rgba(45,27,78,0.5)] group">
        
        {/* --- DEEP GLASS & BUBBLEGUM GLOW ORBS --- */}
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-[#EC4899]/30 rounded-full blur-3xl pointer-events-none group-hover:bg-[#EC4899]/50 transition-all duration-700" />
        <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#9333EA]/40 rounded-full blur-3xl pointer-events-none group-hover:bg-[#A855F7]/60 transition-all duration-700" />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-[#F472B6]/20 rounded-full blur-2xl pointer-events-none" />

        {/* --- MAIN FLEX CONTAINER --- */}
        <div className="relative z-10 flex flex-row items-center justify-between h-full gap-6">
          
          {/* LEFT SIDE: CONTENT */}
          <div className="flex flex-col h-full flex-1">
            {/* Header Section */}
            <div className="mb-6">
              <h2 className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight drop-shadow-md">
                Earn Rewards
              </h2>
              <p className="text-xs font-extrabold text-[#F0ABFC] tracking-widest uppercase mt-1">
                Spin to Win Gold
              </p>
            </div>

            {/* Body Content */}
            <div className="flex-1 space-y-2 mb-8">
              <h3 className="text-white/95 font-black text-lg md:text-2xl leading-tight drop-shadow-sm">
                Try Your Luck, <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F472B6] to-[#E879F9]">Win Big!</span>
              </h3>

              <p className="text-[#E9D5FF] font-bold text-xs uppercase tracking-widest opacity-90">
                Spin • Win • Celebrate
              </p>
            </div>

            {/* Action Section */}
            <div className="space-y-4">
              <p className="text-[#FFE066] font-bold text-xs tracking-wider leading-relaxed drop-shadow">
                Unlock your financial freedom <br className="hidden md:block" />
                with every turn
              </p>

              <div className="flex">
                <Link
                  to="/app/rewards-and-spin/spin-wheel"
                  className="bg-gradient-to-r from-[#FFE066] via-[#FFC527] to-[#FFB703] hover:brightness-110 text-[#1F1200] px-8 py-3.5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all duration-300 active:scale-95 shadow-[0_10px_25px_rgba(255,183,3,0.35)] hover:shadow-[0_12px_30px_rgba(255,183,3,0.5)] whitespace-nowrap inline-block"
                >
                  Play & Win More
                </Link>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: IMAGE */}
          <div className="hidden md:block flex-shrink-0 relative">
            <div className="absolute inset-0 bg-[#E879F9]/20 rounded-full blur-2xl group-hover:bg-[#E879F9]/40 transition-all duration-500" />
            <img
              src="/wheel.png"
              alt="Reward Wheel"
              className="relative z-10 w-32 sm:w-44 lg:w-60 opacity-95 group-hover:scale-105 group-hover:rotate-12 transition-all duration-700 pointer-events-none drop-shadow-[0_15px_35px_rgba(232,121,249,0.4)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}