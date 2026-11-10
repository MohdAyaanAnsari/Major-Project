import { useState } from "react";
import { Zap, X } from "lucide-react";


interface InstantProps {
  localPrice: number | ""
  setLocalPrice: (val: number | "") => void
  handlePurchase: () => void
  isProcessing: boolean
  livePricePerGram: number | null
}

export const InstantPurchaseView = ({ localPrice, setLocalPrice, handlePurchase, isProcessing, livePricePerGram }: InstantProps) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const quickAmounts = [100, 500, 1000, 2000, 5000, 10000];

  // Calculations
  const totalAmount = Number(localPrice) || 0;
  const gstAmount = totalAmount * 0.03; // 3% GST
  const platinumValue = totalAmount - gstAmount;

  const platinumGrams =
    localPrice && livePricePerGram
      ? (Number(localPrice) / livePricePerGram).toFixed(4)
      : "0.0000"

  const handleInitialClick = () => {
    if (localPrice && localPrice > 0) {
      setShowBreakdown(true);
    }
  };

  const confirmPurchase = () => {
    setShowBreakdown(false);
    handlePurchase();
  };

  return (
    <div className="relative space-y-6 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-5xl font-black italic uppercase leading-[0.9] tracking-tighter">
        Save Instantly, <br />
        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4B3774] to-[#3B82F6]">Grow Faster.</span>
      </h2>

      <div className="bg-white/2 border border-white/10 rounded-4xl p-6 lg:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] lg:text-xs font-black text-gray-500 uppercase tracking-widest">Deposit Amount</p>
            <span className="text-[10px] font-bold text-gray-300 flex items-center gap-2 italic">
              <div className="w-1.5 h-1.5 rounded-full bg-gray-300 animate-pulse" />Platinum · {platinumGrams} g
            </span>
          </div>
          <div className="flex items-center border-b lg:border-b-2 border-white/10 focus-within:border-gray-300 pb-2 transition-all">
            <span className="text-2xl lg:text-3xl font-black text-gray-400 mr-3">₹</span>
            <input
              type="number"
              value={localPrice}
              placeholder="0"
              step={1}
              min={0}
              onKeyDown={(e) => {
                const invalidKeys = [".", "e", "E", "+", "-"]
                if (invalidKeys.includes(e.key)) {
                  e.preventDefault()
                }
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData.getData("text")
                if (!/^\d+$/.test(pasted)) {
                  e.preventDefault()
                }
              }}
              className="bg-transparent text-3xl lg:text-5xl font-black outline-none w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              onChange={(e) => setLocalPrice(e.target.value === "" ? "" : Number(e.target.value))}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {quickAmounts.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setLocalPrice(amt)}
              className={`py-3 rounded-xl cursor-pointer font-black text-sm border-2 transition-all ${localPrice === amt ? "bg-gray-300 border-white/20 text-black" : "bg-white/5 border-white/10 text-gray-500 hover:border-white/20"}`}
            >
              ₹{amt >= 1000 ? `${amt / 1000}k` : amt}
            </button>
          ))}
        </div>

        <button
          disabled={!localPrice || isProcessing}
          onClick={handleInitialClick}
          className="group cursor-pointer w-full py-4 lg:py-5 bg-gray-300 text-black rounded-xl lg:rounded-2xl text-lg font-black uppercase italic flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all shadow-lg"
        >
          {isProcessing ? "Processing..." : "Buy Now"}
          <Zap className={`w-5 h-5 fill-current ${isProcessing ? "animate-spin" : "group-hover:animate-pulse"}`} />
        </button>
      </div>

      {/* --- CONFIRMATION BREAKDOWN MODAL --- */}
      {showBreakdown && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#3A2A5E] w-full max-w-md border border-white/10 rounded-3xl p-6 relative shadow-2xl overflow-hidden">

            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold text-white">Breakdown</h3>
              <button onClick={() => setShowBreakdown(false)} className="text-gray-400 cursor-pointer hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Inner Card (as per image) */}
            <div className="border border-[#A855F7]/30 rounded-2xl p-6 bg-white/5 space-y-4 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-300 font-bold">platinum Value</span>
                <span className="text-white font-black text-lg">₹{platinumValue.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300 font-bold">GST (3%)</span>
                <span className="text-white font-black text-lg">₹{gstAmount.toFixed(2)}</span>
              </div>

              <div className="border-t border-dashed border-white/20 my-4" />

              <div className="flex justify-between items-center">
                <span className="text-white font-black">Amount to be paid</span>
                <span className="text-white font-black text-xl">₹{totalAmount}</span>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <span className="text-emerald-400 text-xs font-black uppercase tracking-wider">Quantity</span>
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <span className="text-sm">💰</span>
                  <span className="text-sm font-bold">({platinumGrams} g)</span>
                </div>
              </div>
            </div>

            {/* Final Action Button */}
            <button
              onClick={confirmPurchase}
              className="w-full py-4 md:py-0 bg-gray-300 text-[#1F1B0F] rounded-2xl text-xl font-black uppercase transition-all active:scale-95"
            >
              Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};