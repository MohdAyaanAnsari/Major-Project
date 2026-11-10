// import { Link } from "@tanstack/react-router";

export default function Learn() {
  return (
    <div className="w-full p-4 h-full">
      {/* --- MAIN GLASS CONTAINER --- */}
      <div className="relative overflow-hidden h-full rounded-[2.5rem] p-6 md:p-10 border border-white/20 bg-gradient-to-br from-[#2D1B4E]/80 via-[#4A1E6D]/60 to-[#6B21A8]/40 backdrop-blur-xl shadow-[0_20px_50px_rgba(45,27,78,0.5)] group cursor-pointer transition-all flex flex-row items-center justify-between">
        
        {/* --- DEEP GLASS & BUBBLEGUM GLOW ORBS --- */}
        <div className="absolute -top-12 -left-12 w-44 h-44 bg-[#F472B6]/25 rounded-full blur-3xl pointer-events-none group-hover:bg-[#F472B6]/40 transition-all duration-700" />
        <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#9333EA]/35 rounded-full blur-3xl pointer-events-none group-hover:bg-[#A855F7]/55 transition-all duration-700" />

        {/* --- LEFT CONTENT --- */}
        <div className="space-y-4 relative z-10 flex-1">
          <h4 className="text-xl md:text-3xl font-black text-white leading-tight drop-shadow-md">
            Learn in a <br className="xs:hidden" /> minute
          </h4>
          
          <p className="text-xs font-extrabold text-[#F0ABFC] uppercase tracking-widest hidden md:block opacity-90">
            Master your gold journey
          </p>

          <div className="flex">
            <button 
              // to="/app/dashboard/goldMastery" 
              className="bg-gradient-to-r from-[#FFE066] via-[#FFC527] to-[#FFB703] hover:brightness-110 text-[#1F1200] px-6 md:px-8 py-3.5 rounded-2xl text-[10px] md:text-xs font-black uppercase tracking-widest transition-all duration-300 active:scale-95 whitespace-nowrap inline-block shadow-[0_10px_25px_rgba(255,183,3,0.35)] hover:shadow-[0_12px_30px_rgba(255,183,3,0.5)]"
            >
              Watch Now
            </button>
          </div>
        </div>

        {/* --- RIGHT IMAGE WITH GLOW --- */}
        <div className="shrink-0 relative z-10">
          <div className="absolute inset-0 bg-[#E879F9]/20 rounded-full blur-2xl group-hover:bg-[#E879F9]/40 transition-all duration-500" />
          <img 
            src="/gold-coin.png" 
            className="relative z-10 w-32 sm:w-40 lg:w-56 object-contain group-hover:rotate-12 group-hover:scale-105 transition-all duration-700 pointer-events-none drop-shadow-[0_15px_35px_rgba(232,121,249,0.35)]" 
            alt="Gold coins"
          />
        </div>
      </div>
    </div>
  );
}