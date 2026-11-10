import { useLayoutEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {  Ticket, Zap, Star, Info, CheckCircle2, ArrowLeft } from "lucide-react";
import { useAuthGuard } from "@/hooks/useAuthGuard";

export const Route = createFileRoute("/app/forms/promo-code")({
  component: PromoHubPage,
});

function PromoHubPage() {

  useLayoutEffect(() => {
  document.title = "Promo Code | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);


  const canRender = useAuthGuard();
  const [promoCode, setPromoCode] = useState("");

  const activeOffers = [
    { code: "GOLD2026", desc: "Get ₹50 extra gold on first save", expiry: "Ends in 2 days", icon: <Star className="text-yellow-400" /> },
    { code: "FESTIVE10", desc: "10% off on processing fees", expiry: "Ends in 5 days", icon: <Zap className="text-purple-400" /> },
  ];

  if(!canRender) return null;


  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-10">
      {/* Header - Matching established premium style */}
      <header className="flex items-center px-6 py-3 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
        <div className="w-full mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <div
              onClick={() => window.history.back()}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </div>
            <div className="ml-4">
              <h1 className="md:text-2xl text-lg font-black tracking-tight leading-none text-white  italic">
                Promo Hub
              </h1>
              <span className="text-[10px] text-[#C084FC] font-bold  tracking-widest mt-1 block">
                Unlock Exclusive 24K Rewards
              </span>
            </div>
          </div>
          <Info className="w-5 h-5 text-gray-500 hidden md:block" />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Apply Promo Code Card */}
          <section className="space-y-6">
            <div className="border border-white/10 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
              {/* Decorative Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#A855F7]/20 blur-[80px] rounded-full group-hover:bg-[#A855F7]/30 transition-all" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                    <Ticket className="w-6 h-6 text-[#C084FC]" />
                  </div>
                  <h2 className="text-xl font-black uppercase italic tracking-tight">Redeem Code</h2>
                </div>

                <div className="space-y-4">
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      placeholder="ENTER CODE (e.g. GOLD50)"
                      /* Added pr-14 to prevent text from going under the icon */
                      className="w-full bg-white/3 border border-white/10 text-white placeholder-gray-500 rounded-2xl p-5 pr-14 focus:ring-2 focus:ring-[#A855F7] outline-none transition-all font-bold tracking-widest"
                    />
                    {promoCode.length > 3 && (
                      <div className="absolute right-4 p-1 bg-[#1F1B0F]/50 backdrop-blur-sm rounded-lg">
                        <CheckCircle2 className="text-green-500 w-6 h-6 animate-pulse" />
                      </div>
                    )}
                  </div>
                  
                  <button className="w-full py-5 md:py-0 bg-linear-to-r from-[#A855F7] to-[#C4B5FD] rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-[#A855F7]/40 active:scale-[0.98] transition-all h-[60px]">
                    Apply Reward
                  </button>
                </div>
                
                <p className="mt-6 text-xs text-gray-500 font-bold text-center leading-relaxed">
                  By applying, you agree to our Promotion Terms & Conditions.
                </p>
              </div>
            </div>
          </section>

          {/* Right Column: Active Offers List */}
          <section>
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-[0.2em] ml-2 mb-4">Available for you</h3>
            <div className="space-y-4">
              {activeOffers.map((offer, idx) => (
                <div 
                  key={idx}
                  className="bg-white/3 border border-white/10 rounded-4xl p-6 hover:bg-white/6 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:border-[#A855F7]/50 transition-colors">
                        {offer.icon}
                      </div>
                      <div>
                        <h4 className="font-black text-sm uppercase tracking-tight italic text-white group-hover:text-[#C084FC] transition-colors">
                          {offer.code}
                        </h4>
                        <p className="text-[11px] text-gray-400 font-bold mt-1">
                          {offer.desc}
                        </p>
                      </div>
                    </div>
                    <span className="text-[9px] font-black bg-white/5 px-3 py-1 rounded-full text-gray-500 uppercase">
                      {offer.expiry}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Hint Card */}
            <div className="my-8 bg-linear-to-br from-[#A855F7]/40 to-white/3 border border-white/5 rounded-4xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] rounded-lg rotate-[-10deg] flex items-center justify-center shrink-0">
                <Star className="w-6 h-6 text-[#1F1B0F] fill-current" />
              </div>
              <p className="text-xs font-bold text-white">
                Check your notifications daily for personalized promo codes!
              </p>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}