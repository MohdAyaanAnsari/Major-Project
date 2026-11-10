import { useState, useCallback, useEffect, useMemo, useLayoutEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Zap, RefreshCw, ArrowLeft, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MarketChart } from "./-components/MarketChart";
import { getMetalPrice } from "@/api/gold";
import {
  getGold24KPriceChart,
  getGold22KPriceChart,
  getGold18KPriceChart,
  getSilverPriceChart,
  getPlatinumPriceChart,
  ChartRange, // Import the type
} from "@/api/priceChart";

const METALS = [
  { id: 'gold', label: 'Gold', color: '#EAB308', basePrice: 7200, route: "/app/saving/gold" },
  { id: 'silver', label: 'Silver', color: '#A694B8', basePrice: 90, route: "/app/saving/silver" },
  // { id: 'platinum', label: 'Platinum', color: '#909191', basePrice: 3500, route: "/app/saving/platinum" }
];

const PURITIES = [
  { label: "24K", multiplier: 1 },
  { label: "22K", multiplier: 0.9167 },
  { label: "18K", multiplier: 0.75 },
];

export const Route = createFileRoute("/app/market-price/")({
  component: MarketPricePage,
});

function MarketPricePage() {
  const [activeMetal, setActiveMetal] = useState('gold');
  const [isPurityOpen, setIsPurityOpen] = useState(false);
  const [activeTimeframe, setActiveTimeframe] = useState<ChartRange>("1W");
  const [purity, setPurity] = useState("24K");
  
  const [chartData, setChartData] = useState<{ day: string; price: number }[]>([]);
  const [livePrice, setLivePrice] = useState<number | null>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [chartKey, setChartKey] = useState(0);

  const currentMetal = METALS.find(m => m.id === activeMetal) || METALS[0];

  const currentMultiplier = activeMetal === 'gold' 
    ? PURITIES.find(p => p.label === purity)?.multiplier || 1 
    : 1;

  const displayedPrice = livePrice ? livePrice * currentMultiplier : null;

  const adjustedChartData = useMemo(() => {
    if (!chartData || chartData.length === 0) return [];

    const now = new Date();
    const n = chartData.length;

    // 1. Define the true span of days for each timeframe
    let totalDaysSpan = 7;
    if (activeTimeframe === "1W") totalDaysSpan = 6; // Today + 6 previous days = 7 total
    else if (activeTimeframe === "1M") totalDaysSpan = 30;
    else if (activeTimeframe === "6M") totalDaysSpan = 180;
    else if (activeTimeframe === "1Y") totalDaysSpan = 365;

    // 2. Calculate exactly how many days each data point represents
    const daysPerPoint = totalDaysSpan / Math.max(n - 1, 1);

    return chartData.map((d, index) => {
      // How many points away from the current day is this point?
      const stepsBack = (n - 1) - index;
      
      const date = new Date(now);
      // Multiply steps by the exact day fraction and round it
      const daysToSubtract = Math.round(stepsBack * daysPerPoint);
      date.setDate(date.getDate() - daysToSubtract);

      let formattedDay = d.day;

      // 3. Format cleanly based on the timeframe
      if (activeTimeframe === "1W") {
        formattedDay = date.toLocaleDateString("en-US", { weekday: "short" }); // "Fri", "Thu"
      } 
      else if (activeTimeframe === "1M" || activeTimeframe === "6M") {
        formattedDay = date.toLocaleDateString("en-US", { day: "numeric", month: "short" }); // "20 Feb"
      } 
      else if (activeTimeframe === "1Y") {
        formattedDay = date.toLocaleDateString("en-US", { month: "short", year: "numeric" }); // "Feb 2026"
      }

      return {
        ...d,
        day: formattedDay,
        price: Number(d.price) * currentMultiplier
      };
    });
  }, [chartData, currentMultiplier, activeTimeframe]);

  const numericPurityOffset = useMemo(() => {
    switch (purity) {
      case "24K": return 1000;
      case "22K": return 2000;
      case "18K": return 3000;
      default: return 0;
    }
  }, [purity]);

  const finalChartKey = chartKey + numericPurityOffset;

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      /* ---------- 1. FETCH LIVE PRICE ---------- */
      const priceRes = await getMetalPrice();
      
      if (priceRes.success) {
        const priceMap: Record<string, number> = {
          gold: Number(priceRes.data.price_per_gram_gold24K),
          silver: Number(priceRes.data.price_per_gram_silver),
          platinum: Number(priceRes.data.price_per_gram_platinum),
        };
        setLivePrice(priceMap[activeMetal] || 0);
      }

      /* ---------- 2. FETCH CHART DATA ---------- */
      let chartResponse: { day: string; price: number }[] = [];

      if (activeMetal === "gold") {
        if (purity === "24K") {
          chartResponse = await getGold24KPriceChart(activeTimeframe);
        } else if (purity === "22K") {
          chartResponse = await getGold22KPriceChart(activeTimeframe);
        } else {
          chartResponse = await getGold18KPriceChart(activeTimeframe);
        }
      } else if (activeMetal === "silver") {
        chartResponse = await getSilverPriceChart(activeTimeframe);
      } else if (activeMetal === "platinum") {
        chartResponse = await getPlatinumPriceChart(activeTimeframe);
      }

      setChartData(chartResponse);
      setChartKey((prev) => prev + 1);
    } catch (err) {
      console.error("❌ Market chart fetch failed:", err);
      setChartData([]);
    } finally {
      setIsLoading(false);
    }
  }, [activeMetal, activeTimeframe, purity]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Debug log for adjusted data
  useEffect(() => {
  }, [adjustedChartData]);

  useLayoutEffect(() => {
    document.title = "Market Price | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white pb-16 md:pb-10">
      <header className="w-full flex items-center px-2 md:px-6 py-3 border-b border-white/5 sticky top-0 z-50 backdrop-blur-xl">
        <div className="w-full mx-auto flex items-center gap-4">
          <div onClick={() => window.history.back()} className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight">{currentMetal.label} Market</h1>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] text-gray-400 font-bold tracking-widest">Live Updates</span>
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 pt-8 flex flex-col md:flex-row items-start md:items-center gap-4">
        <div className="inline-flex p-1.5 bg-white/3 border border-white/10 rounded-[1.25rem] backdrop-blur-md relative">
          {METALS.map((metal) => {
            const isActive = activeMetal === metal.id;
            return (
              <button
                key={metal.id}
                onClick={() => {
                    setActiveMetal(metal.id);
                    if (metal.id !== 'gold') setPurity("24K");
                }}
                className={`relative px-4 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.15em] transition-all duration-300 z-10
                  ${isActive ? 'text-[#0A0410]' : 'text-gray-400 hover:text-white'}`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeMetalIndicator"
                    className="absolute inset-0 bg-white rounded-[0.85rem]"
                    transition={{ type: "spring", bounce: 0.18, duration: 0.5 }}
                  />
                )}
                <span className="relative z-20">{metal.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
  {activeMetal === 'gold' && (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="relative min-w-[160px]"
    >
      {/* Trigger Button */}
      <button
        onClick={() => setIsPurityOpen(!isPurityOpen)}
        className="w-full flex items-center justify-between bg-white/3 border border-white/10 text-white text-[11px] font-black uppercase tracking-widest pl-6 pr-4 py-3.5 rounded-2xl outline-none focus:border-white/50 transition-all hover:bg-white/10 cursor-pointer"
      >
        <span>{purity} Purity</span>
        <motion.div
          animate={{ rotate: isPurityOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </motion.div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isPurityOpen && (
          <>
            {/* Click away overlay */}
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsPurityOpen(false)} 
            />
            
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="absolute top-[calc(100%+8px)] left-0 right-0 z-50 border border-white/10 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-xl"
            >
              {PURITIES.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setPurity(p.label);
                    setIsPurityOpen(false);
                  }}
                  className={`cursor-pointer w-full text-left px-6 py-3.5 text-[11px] font-black uppercase tracking-widest transition-colors
                    ${purity === p.label 
                      ? 'bg-white/10 text-white' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                >
                  {p.label} Purity
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )}
</AnimatePresence>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white/2 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
              <div className="p-8 pb-0 flex justify-between items-start">
                <div>
                  <p className="text-[11px] text-gray-500  font-black tracking-[0.2em] mb-2">
                    Current {activeMetal === 'gold' ? purity : ''} {currentMetal.label} Rate
                  </p>
                  <h2 className="text-4xl lg:text-6xl font-black italic tracking-tighter">
                    {isLoading ? "..." : `₹${displayedPrice?.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}<span className="text-[20px]">/g</span>
                  </h2>
                </div>
                <button
                  onClick={fetchData}
                  disabled={isLoading}
                  className="p-4 md:py-0 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all disabled:opacity-30 group"
                >
                  <RefreshCw className={`w-5 h-5 text-gray-400 group-hover:text-white ${isLoading ? `animate-spin` : ``}`} />
                </button>
              </div>

              <div className="h-[350px] lg:h-[450px] w-full px-4 mt-4 relative">
                {isLoading ? (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-gray-500 animate-pulse">Loading chart...</p>
                  </div>
                ) : (
                  <MarketChart
                    data={adjustedChartData}
                    color={currentMetal.color}
                    chartKey={finalChartKey} 
                  />
                )}
              </div>

              <div className="p-6 pt-0">
                <div className="flex p-1.5 bg-black/40 rounded-2xl border border-white/5 backdrop-blur-sm">
                  {(['1W', '1M', '6M', '1Y'] as ChartRange[]).map((time) => (
                    <button
                      key={time}
                      onClick={() => setActiveTimeframe(time)}
                      className="flex-1 py-2.5 text-[10px] font-black rounded-xl transition-all relative z-10"
                      style={{ color: activeTimeframe === time ? '#000' : '#6b7280' }}
                    >
                      {activeTimeframe === time && (
                        <motion.div
                          layoutId="activeTime"
                          className="absolute inset-0 rounded-lg -z-10 shadow-lg"
                          style={{ backgroundColor: currentMetal.color }}
                          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                        />
                      )}
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-4 space-y-6">
            <div
              className="rounded-[2.5rem] p-10 text-black relative overflow-hidden group shadow-2xl"
              style={{ background: `linear-gradient(135deg, ${currentMetal.color}, #ffffff)` }}
            >
              <div className="relative z-10">
                <div className="w-14 h-14 bg-black/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
                  <Zap className="w-7 h-7 fill-black" />
                </div>
                <h3 className="text-3xl font-black leading-tight mb-2  italic tracking-tighter">
                  Secure Your <br/> {currentMetal.label}
                </h3>
                <Link to={currentMetal.route} className="bg-black text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest inline-block hover:scale-105 transition-transform shadow-lg shadow-black/20 mt-4">
                  Start Saving
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}