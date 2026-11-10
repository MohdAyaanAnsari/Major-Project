import { useState } from "react";
import { Zap, X } from "lucide-react";
import { getMetalBreakdown, MetalReward } from "@/api/breakdown"

interface IdleProps {
  localPrice: number | "";
  setLocalPrice: (val: number | "") => void;
  handleActivate: () => void;
  purity: "24K" | "22K" | "18K";
  livePrice: number | null
}

export const WeeklyIdleView = ({
  localPrice,
  setLocalPrice,
  handleActivate,
  purity,
}: IdleProps) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const MAX_AMOUNT = 100000;
  const [breakdown, setBreakdown] = useState<null | {
    amountToBePaid: number
    gstPercent: number
    gst: number
    metalValue: number
    quantity: number
    reward: MetalReward
  }>(null)

  const handleStartClick = async () => {
    if (!localPrice || localPrice <= 0) return

    try {

      const res = await getMetalBreakdown({
        amount: Number(localPrice),
        metalType: `gold_${purity}`, // 🔁 change if needed
      })

      setBreakdown(res)
      setShowBreakdown(true)
    } catch (err) {
      console.error("Breakdown error", err)
    }
  };

  const confirmSIP = () => {
    setShowBreakdown(false);
    handleActivate();
  };

  return (
    <div className="relative space-y-6 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-4">
        <h2 className="text-3xl md:text-5xl font-black italic uppercase leading-[0.9] tracking-tighter">
          Accelerate <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-100 to-yellow-400">
            Weekly.
          </span>
        </h2>
      </div>

      <div className="bg-white/2 border border-white/10 rounded-4xl p-6 lg:p-8 space-y-6">
        {/* AMOUNT INPUT */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] lg:text-xs font-black text-gray-500 uppercase tracking-widest">
              Select Weekly Deposit
            </p>
            <span className="text-[10px] font-bold text-yellow-500 italic">
              {purity} Gold SIP
            </span>
          </div>
          {Number(localPrice) > MAX_AMOUNT && (
            <p className="text-xs text-red-400 font-bold">
              Maximum allowed amount is ₹1,00,000
            </p>
          )}


          <div className="flex items-center border-b lg:border-b-2 border-white/10 focus-within:border-yellow-400 pb-2 transition-all">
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
              className="bg-transparent text-yellow-400 text-3xl lg:text-5xl font-black outline-none w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder-yellow-400/50"
              onChange={(e) => {
                const val = e.target.value

                if (val === "") {
                  setLocalPrice("")
                  return
                }

                const num = Number(val)

                if (isNaN(num)) return

                // 🚫 Hard limit
                if (num > MAX_AMOUNT) {
                  setLocalPrice(MAX_AMOUNT)
                  return
                }

                setLocalPrice(num)
              }}

            />
          </div>
        </div>

        {/* QUICK AMOUNTS */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {[10, 20, 50, 100, 500, 1000].map((amt) => (
            <button
              key={amt}
              onClick={() => setLocalPrice(amt)}
              className={`py-3 rounded-xl cursor-pointer font-black text-sm border-2 transition-all ${localPrice === amt
                ? "bg-yellow-400 border-yellow-300 text-gray-600 shadow-lg shadow-yellow-400/20"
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
          className="w-full py-4 cursor-pointer lg:py-5 bg-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl lg:rounded-2xl text-lg text-gray-600 font-black uppercase italic flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-[0.98] transition-all shadow-xl shadow-yellow-400/30"
        >
          Start SIP
          <Zap className="w-5 h-5 fill-current" />
        </button>
      </div>

      {/* --- BREAKDOWN MODAL --- */}
      {showBreakdown && breakdown && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#3A2A5E] w-full max-w-md border border-white/10 rounded-3xl p-6 relative shadow-2xl">

            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-sm font-bold text-white">Breakdown</h3>
              <button onClick={() => setShowBreakdown(false)}>
                <X className="w-6 h-6 text-gray-400 hover:text-white" />
              </button>
            </div>

            {/* Breakdown Card */}
            <div className="border border-[#A855F7]/30 rounded-2xl p-6 bg-white/5 space-y-4 mb-8">

              <div className="flex justify-between">
                <span className="text-gray-300 font-bold">Gold {purity} Value</span>
                <span className="text-white font-black text-lg">
                  ₹{breakdown.metalValue.toFixed(4)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-300 font-bold">
                  GST ({breakdown.gstPercent}%)
                </span>
                <span className="text-white font-black text-lg">
                  ₹{breakdown.gst.toFixed(2)}
                </span>
              </div>

              <div className="border-t border-dashed border-white/20 my-4" />

              <div className="flex justify-between">
                <span className="text-white font-black">Amount to be paid</span>
                <span className="text-white font-black text-xl">
                  ₹{breakdown.amountToBePaid}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase">
                  Quantity
                </span>
                <span className="font-semibold">
                  ({breakdown.quantity.toFixed(4)} g)
                </span>
              </div>
              {/* {breakdown.reward.isApplied ? 
              <div className="flex items-center justify-between">
                <span className="text-emerald-400 text-xs font-semibold uppercase">
                  Free Gold (Coupon)
                </span>
                <span className="text-emerald-400 font-bold">
                  (+{breakdown.reward.extraMetalGrams.toFixed(4)} g)
                </span>
              </div>

              : "" } */}

            </div>

            <button
              onClick={confirmSIP}
              className="w-full py-4 bg-gray-100 text-[#1F1B0F] rounded-2xl text-xl font-black uppercase"
            >
              Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
