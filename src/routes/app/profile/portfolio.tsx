import { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ChevronDown, Clock, Calendar, Zap, BarChart3, Loader2, Check } from 'lucide-react'
import { getUserPortfolio2 } from '@/api/portfolio'

export const Route = createFileRoute('/app/profile/portfolio')({
  component: PortfolioPage,
})

const StatBox = ({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) => (
  <div className="bg-white/5 rounded-xl p-2.5 flex flex-col border border-white/5">
    <div className="flex items-center gap-1.5 mb-0.5">
      {icon}
      <span className="text-[8px] text-gray-400 uppercase font-bold">{label}</span>
    </div>
    <span className="font-bold text-xs text-white">₹ {value}</span>
  </div>
);

// --- Modern Purity Selector Sub-Component ---
const ModernSelector = ({ current, options, onSelect }: { current: string, options: string[], onSelect: (val: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/20 h-fit hover:bg-white/30 transition-colors px-2.5 rounded-xl flex items-center gap-2 border border-white/10"
      >
        <span className="text-[11px] font-black">{current}</span>
        <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-24 bg-white/70 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-[100] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { onSelect(opt); setIsOpen(false); }}
              className="w-full px-4 py-3 text-[10px] font-bold flex items-center justify-between hover:bg-yellow-300/40 cursor-pointer transition-colors border-b border-white/5 last:border-0"
            >
              {opt}
              {current === opt && <Check size={12} className="text-yellow-400" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const PortfolioCard = ({
  type, totalValue, weight, variant, stats, onPurityChange, isExpandable, purity, className = ""
}: any) => {
  const themes = {
    gold: "bg-gradient-to-br from-[#FFE55E] via-[#FFD700] to-[#B8860B] text-black",
    silver: "bg-gradient-to-br from-[#E8E8E8] via-[#C0C0C0] to-[#A9A9A9] text-black",
    platinum: "bg-gradient-to-br from-[#F3F0F7] via-[#D8D1E0] to-[#A1ABB5] text-black",
  };

  return (
    <div className={`bg-white/5 rounded-3xl p-3 shadow-2xl border border-white/10 w-full transition-all duration-300 backdrop-blur-md ${className}`}>
      <div className={`rounded-2xl p-4 mb-3 ${themes[variant as keyof typeof themes]} shadow-lg`}>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[14px] font-bold text-[#1F1B0F]  tracking-wider">{type} Holdings</p>
            <h2 className="text-2xl font-black leading-tight">{weight}</h2>
          </div>

          {isExpandable && (
            <ModernSelector
              current={purity}
              options={["24K", "22K", "18K"]}
              onSelect={onPurityChange}
            />
          )}
        </div>

        <div className="flex justify-between mt-1 border-t border-black/10 pt-3">
          <div>
            <p className="text-[10px] uppercase font-bold opacity-60">Total Savings</p>
            <p className="font-bold text-base">₹ {totalValue}</p>
          </div>
          {/* <div className="text-right">
            <p className="text-[10px] uppercase font-bold opacity-60">Live Rate</p>
            <p className="font-bold text-base">₹ {liveRate}/g</p>
          </div> */}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {/* <StatBox label="Instant" value={stats.instant} icon={<Zap size={12} className="text-[#C084FC]" />} /> */}
        {/* <StatBox label="Daily" value={stats.daily} icon={<Clock size={12} className="text-[#C084FC]" />} />
        <StatBox label="Weekly" value={stats.weekly} icon={<Calendar size={12} className="text-[#C084FC]" />} />
        <StatBox label="Monthly" value={stats.monthly} icon={<BarChart3 size={12} className="text-[#C084FC]" />} /> */}
      </div>
    </div>
  );
};

function PortfolioPage() {
  const [selectedPurity, setSelectedPurity] = useState("24K");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useLayoutEffect(() => {
    document.title = "Portfolio | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);


  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await getUserPortfolio2();
        if (response.data.success) setData(response.data);
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#3A2A5E]">
      <Loader2 className="animate-spin text-yellow-500" size={40} />
    </div>
  );

  // const currentGold = data.gold[selectedPurity];
  const goldStatsKey = `${selectedPurity}_Rupee`;

  return (
    <div className="min-h-screen max-w-7xl mx-auto text-white pb-10">
      <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className='w-full items-center flex justify-between'>
          <div className="w-full mx-auto flex items-center">
            <div
              onClick={() => window.history.back()}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </div>
            <div className="ml-4">
              <h1 className="text-lg md:text-xl font-black tracking-tight leading-none ">
                Portfolio
              </h1>
              {/* <p className="text-[10px] text-[#C084FC] font-bold uppercase tracking-widest mt-1">
                Earnings Overview
              </p> */}
            </div>
          </div>
          <p className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-[10px] font-bold border border-green-500/30">
            LIVE
          </p>
        </div>
      </div>
      <main className="max-w-2xl pb-13 md:pb-0 lg:max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 pt-3 px-4 lg:px-6">
        {/* Branding Side */}
        <div className="hidden lg:flex flex-[1.5] flex-col justify-center items-start space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="space-y-4">
            <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.9]">
              BUILD YOUR <br />
              <span className="bg-linear-to-r from-yellow-100 to-yellow-400 bg-clip-text text-transparent italic">
                DIGITAL FORTRESS
              </span>
            </h2>
          </div>
          <div className="relative w-full max-w-lg">
            <div className="absolute top-0 -left-4 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl" />
            <img src="/monthly.png" alt="Wealth Assets" className="relative rotate-y-180 w-full h-auto object-contain rounded-3xl mix-blend-lighten opacity-80" />
          </div>
        </div>

        {/* Cards Side */}
        <div className="w-full lg:w-[380px] flex flex-col gap-5 relative">
          <PortfolioCard
            type={`Gold ${selectedPurity}`}
            variant="gold"
            // totalValue={currentGold.totalValue.toLocaleString()}
            totalValue={"50,000"}
            // weight={`${currentGold.holdingsGram.toFixed(4)} g`}
            weight={`${370} g`}
            // liveRate={currentGold.liveRate.toLocaleString()}
            // stats={currentGold[goldStatsKey]}
            isExpandable
            purity={selectedPurity}
            onPurityChange={setSelectedPurity}
          />

          <PortfolioCard
            type="Silver"
            variant="silver"
            // totalValue={data.silver.totalValue.toLocaleString()}
            // weight={`${data.silver.holdingsGram.toFixed(3)} g`}
            // liveRate={data.silver.liveRate.toLocaleString()}
            // stats={data.silver.silver_Rupee}
          />

          {/* <PortfolioCard
            type="Platinum"
            variant="platinum"
            totalValue={data.platinum.totalValue.toLocaleString()}
            weight={`${data.platinum.holdingsGram.toFixed(3)} g`}
            liveRate={data.platinum.liveRate.toLocaleString()}
            stats={data.platinum.platinum_Rupee}
          /> */}
        </div>
      </main>
    </div>
  )
}