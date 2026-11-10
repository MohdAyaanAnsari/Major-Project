import { useState } from "react";
import { Info, Zap, X } from "lucide-react";

interface IdleProps {
  localPrice: number | "";
  setLocalPrice: (val: number | "") => void;
  handleActivate: () => void;
}

export const MonthlyIdleView = ({
  localPrice,
  setLocalPrice,
  handleActivate,
}: IdleProps) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [lockedAmount, setLockedAmount] = useState<number>(0);

  // 🔒 calculations from LOCKED snapshot only
  const gstAmount = lockedAmount * 0.03;
  const goldValue = lockedAmount - gstAmount;

  const handleStartClick = () => {
    if (!localPrice || Number(localPrice) <= 0) return;

    setLockedAmount(Number(localPrice)); // snapshot
    setShowBreakdown(true);
  };

  const confirmSIP = () => {
    setShowBreakdown(false);
    handleActivate();
  };

  return (
    <div className="relative space-y-6 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl md:text-5xl font-black italic uppercase leading-[0.9] tracking-tighter">
        Build Your <br />
        <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4B3774] to-[#3B82F6]">
          Empire Monthly.
        </span>
      </h2>

      <div className="bg-white/2 border border-white/10 rounded-4xl p-6 lg:p-8 space-y-6">
        {/* AMOUNT INPUT */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] lg:text-xs font-black text-gray-500 uppercase tracking-widest">
              Select Monthly Deposit
            </p>
            <Info size={14} className="text-gray-600 md:hidden" />
          </div>

          <div className="flex items-center border-b lg:border-b-2 border-white/10 focus-within:border-gray-200 pb-2 transition-all">
            <span className="text-2xl lg:text-3xl font-black text-gray-400 mr-3 select-none">
              ₹
            </span>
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
              onChange={(e) =>
                setLocalPrice(
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
            />
          </div>
        </div>

        {/* QUICK AMOUNTS */}
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-3">
          {[2000, 2500, 5000, 10000, 25000].map((amt) => (
            <button
              key={amt}
              onClick={() => setLocalPrice(amt)}
              className={`py-3 rounded-xl cursor-pointer font-black text-sm border-2 transition-all ${
                localPrice === amt
                  ? "bg-gray-200 border-gray-200 text-gray-600 shadow-lg shadow-gray-500/20"
                  : "bg-white/5 border-white/10 text-gray-500 hover:border-white/20"
              }`}
            >
              ₹{amt >= 1000 ? `${amt / 1000}k` : amt}
            </button>
          ))}
        </div>

        {/* START SIP */}
        <button
          onClick={handleStartClick}
          disabled={!localPrice}
          className="w-full py-4 lg:py-5 bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed text-gray-600 rounded-xl lg:rounded-2xl text-lg font-black uppercase italic flex items-center justify-center gap-3 hover:scale-[1.01] transition-all shadow-xl shadow-gray-500/30"
        >
          Start SIP
          <Zap className="w-5 h-5 fill-current" />
        </button>
      </div>

      {/* --- BREAKDOWN MODAL --- */}
      {showBreakdown && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#3A2A5E] w-full max-w-md border border-white/10 rounded-3xl p-6 shadow-2xl">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-white">
                Monthly SIP Breakdown
              </h3>
              <button
                onClick={() => setShowBreakdown(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Breakdown */}
            <div className="border border-[#A855F7]/30 rounded-2xl p-6 bg-white/5 space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-gray-300 font-bold">Gold Value</span>
                <span className="text-white font-black">
                  ₹{goldValue.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-300 font-bold">GST (3%)</span>
                <span className="text-white font-black">
                  ₹{gstAmount.toFixed(2)}
                </span>
              </div>

              <div className="border-t border-dashed border-white/20 my-3" />

              <div className="flex justify-between text-lg">
                <span className="text-white font-black">
                  Monthly Debit Amount
                </span>
                <span className="text-white font-black">
                  ₹{lockedAmount.toFixed(2)}
                </span>
              </div>
            </div>

            {/* CONFIRM */}
            <button
              onClick={confirmSIP}
              className="w-full py-4 md:py-0 bg-gray-200 text-[#1F1B0F] rounded-2xl text-xl font-black uppercase active:scale-95 transition-all"
            >
              Confirm SIP
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
