import { Link } from "@tanstack/react-router";
import { ShieldCheck, Banknote, RefreshCcw, ChevronRight } from "lucide-react";

export default function AutoInvestCard() {
  const features = [
    { icon: RefreshCcw, label: "Spare change", sub: "Auto-invested" },
    { icon: ShieldCheck, label: "13+ Banks", sub: "Fully supported" },
    { icon: Banknote, label: "100% Secure", sub: "Gold locker" },
  ];

  return (
    /* Outer wrapper ensures the card never touches the screen edges on mobile */
    <div className="w-full px-4 py-6 md:mt-10 mb-20 md:px-8 lg:px-12">
      <div className="bg-[#2f2360] text-white rounded-[2.5rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] w-full max-w-7xl mx-auto p-6 md:p-10 lg:p-14 relative overflow-hidden group">
        
        {/* Decorative Glows */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -ml-32 -mb-32" />

        <div className="relative z-10">
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="text-center md:text-left">
              <h2 className="text-[10px] font-black text-purple-400 tracking-[0.3em] mb-2">
                Smart Automation
              </h2>
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter">
                Setup <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-200">Auto-Invest</span>
              </h3>
            </div>
            <p className="text-gray-400 text-xs md:text-sm font-medium text-center md:text-right max-w-xs md:ml-auto">
              Set it and forget it. Your spare change turns into 24K gold automatically.
            </p>
          </header>

          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8">
            {/* Features Row/Grid */}
            <div className="grid grid-cols-3 gap-3 md:gap-6 flex-1">
              {features.map((item, i) => (
                <div 
                  key={i} 
                  className="flex flex-col items-center md:items-start text-center md:text-left p-4 md:p-6 rounded-3xl bg-[#1F1B0F]/40 border border-white/5 hover:bg-[#1F1B0F]/60 transition-colors"
                >
                  <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-2.5 md:p-3 rounded-2xl mb-4 shadow-lg shadow-purple-900/20">
                    <item.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <p className="text-[11px] md:text-sm font-black text-white leading-tight">
                    {item.label}
                  </p>
                  <p className="hidden md:block text-[10px] font-bold text-gray-500 uppercase tracking-tighter mt-1">
                    {item.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Section */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-72">
              <button className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all active:scale-95">
                How it works?
              </button>
              <Link to="/app/saving/selection" className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-purple-900/40 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2">
                Setup Now <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}