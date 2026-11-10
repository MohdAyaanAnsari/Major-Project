import { useState } from "react";
import { Zap, X } from "lucide-react";
import { getMetalBreakdown, MetalReward } from "@/api/breakdown"

type GoldPurity = "24K" | "22K" | "18K"

interface InstantProps {
  purity: GoldPurity
  localPrice: number | ""
  setLocalPrice: (val: number | "") => void
  handlePurchase: () => void
  isProcessing: boolean
  livePricePerGram: number | null
  isCouponApplied: boolean
  points: number | null
  onRemoveCoupon: () => void
}

export const InstantPurchaseView = ({ purity, localPrice, setLocalPrice, handlePurchase, isProcessing, livePricePerGram, isCouponApplied, points, onRemoveCoupon }: InstantProps) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const quickAmounts = [10, 50, 100, 200, 500, 1000];
  const MAX_AMOUNT = 100000;
  const [breakdown, setBreakdown] = useState<null | {
    amountToBePaid: number
    gstPercent: number
    gst: number
    metalValue: number
    quantity: number
    reward: MetalReward
  }>(null)

  const goldGrams =
    localPrice && livePricePerGram
      ? (Number(localPrice) / livePricePerGram).toFixed(4)
      : "0.0000"

  const handleInitialClick = async () => {
    if (!localPrice || localPrice <= 0) return

    try {

      const res = await getMetalBreakdown({
        amount: Number(localPrice),
        metalType: `gold_${purity}`,
      })

      setBreakdown(res)
      setShowBreakdown(true)
    } catch (err) {
      console.error("Breakdown error", err)
    }
  }


  const confirmPurchase = () => {
    setShowBreakdown(false);
    handlePurchase();
  };

  return (
    <div className="relative space-y-6 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="hidden lg:block text-3xl md:text-5xl font-black italic uppercase leading-[0.9] tracking-tighter">
        Save Instantly, <br />
        <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-100 to-yellow-400">Grow Faster.</span>
      </h2>

      <div className="bg-white/2 border border-white/10 rounded-4xl p-6 lg:p-8 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[10px] lg:text-xs font-black text-gray-500 uppercase tracking-widest">Deposit Amount</p>
            <span className="text-[10px] font-bold text-yellow-500 flex items-center gap-2 italic">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
              {purity} Gold · {goldGrams} g
            </span>
            {Number(localPrice) > MAX_AMOUNT && (
              <p className="text-xs text-red-400 font-bold">
                Maximum allowed amount is ₹1,00,000
              </p>
            )}

          </div>
          <div className="flex items-center border-b lg:border-b-2 border-white/10 focus-within:border-yellow-300 pb-2 transition-all">
            <span className="text-2xl lg:text-3xl font-black text-gray-400 mr-3">₹</span>
            <input
              type="number"
              value={localPrice}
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
              placeholder="0"
              className="bg-transparent text-3xl text-yellow-400 lg:text-5xl font-black outline-none w-full [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              onChange={(e) => {
                const val = e.target.value

                onRemoveCoupon();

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
          {localPrice && isCouponApplied ? (
            <span className="relative overflow-hidden inline-flex items-center bg-emerald-500/10 text-emerald-400 border border-emerald-500/40 px-3 py-0.5 font-black text-[12px] rounded-full shadow-[0_0_12px_-2px_rgba(16,185,129,0.3)]">

              {/* The Shining Sweep Layer */}
              <span
                className="pointer-events-none absolute inset-0 -skew-x-20 w-[60%] bg-gradient-to-r from-transparent via-white/40 to-transparent 
                 animate-[shine_5s_ease-in-out_infinite]"
                style={{
                  animationName: 'shine',
                }}
              />

              {/* Inline Keyframes to avoid tailwind.config.js */}
              <style>{`
      @keyframes shine {
        0% { transform: translateX(-150%) skewX(-20deg); }
        20% { transform: translateX(250%) skewX(-20deg); }
        100% { transform: translateX(250%) skewX(-20deg); }
      }
    `}</style>
              <span className="relative z-10">
                +₹ {(Number(localPrice) * 0.05) <= (Number(points) * 0.1) ? (Number(localPrice) * 0.05).toFixed(2) : (Number(points) * 0.1).toFixed(2)} Free Gold
              </span>
            </span>
          ) : ""}
        </div>


        <div className="grid grid-cols-3 lg:grid-cols-6 gap-3">
          {quickAmounts.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setLocalPrice(amt);
                onRemoveCoupon();
              }}
              className={`py-3 rounded-xl cursor-pointer font-black text-sm border-2 transition-all ${localPrice === amt ? "bg-yellow-400 border-yellow-300 text-gray-600" : "bg-white/5 border-white/10 text-gray-500 hover:border-yellow-400/20"}`}
            >
              ₹{amt >= 1000 ? `${amt / 1000}k` : amt}
            </button>
          ))}
        </div>

        <button
          disabled={!localPrice || isProcessing}
          onClick={handleInitialClick}
          className="group cursor-pointer w-full py-4 lg:py-5 bg-yellow-400 text-gray-600 rounded-xl lg:rounded-2xl text-lg font-black uppercase italic flex items-center justify-center gap-3 hover:scale-[1.01] active:scale-95 disabled:opacity-50 transition-all shadow-lg shadow-yellow-400/20"
        >
          {isProcessing ? "Processing..." : "Buy Now"}
          <Zap className={`w-5 h-5 fill-current ${isProcessing ? "animate-spin" : "group-hover:animate-pulse"}`} />
        </button>
      </div>

      {/* --- CONFIRMATION BREAKDOWN MODAL --- */}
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
              {breakdown.reward.isApplied ?
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 text-xs font-semibold uppercase">
                    Free Gold (Coupon)
                  </span>
                  <span className="text-emerald-400 font-bold">
                    (+{breakdown.reward.extraMetalGrams.toFixed(4)} g)
                  </span>
                </div>

                : ""}

            </div>

            {breakdown.reward.isApplied ?
              <div className="max-w-md mx-auto p-1">
                {/* The Outer Container with Gradient and Dashed Border */}
                <div className="relative p-6 rounded-[2.5rem] border-3 border-dashed border-yellow-500/50 bg-gradient-to-br from-[#3A2A5E] via-[#3A2A5E] to-[#33264F] text-white">

                  {/* Top Badge: Free Gold */}
                  <div className="flex justify-center mb-6">
                    <div className="flex items-center gap-2 px-3 py-1 border border-green-400 rounded-lg bg-black/20">
                      <span className="text-green-400 font-bold text-sm">₹ {breakdown.reward.bonusValueInRupees} Free Gold</span>
                    </div>
                  </div>


                  <div className="flex items-center justify-around mb-8">
                    <div className="text-center">
                      <p className="text-xs opacity-80 mb-1">You pay</p>
                      <p className="text-3xl font-black">{localPrice}</p>
                    </div>

                    {/* Vertical Dashed Divider */}
                    <div className="h-10 border-l-2 border-dashed border-white/40"></div>

                    <div className="text-center">
                      <p className="text-xs opacity-80 mb-1">You get</p>
                      <p className="text-3xl font-black text-[#4ADE80]">{Number(localPrice) + Number(breakdown.reward.bonusValueInRupees)}</p>
                    </div>
                  </div>

                  {/* Your Original Button with updated styles */}
                  <button
                    onClick={confirmPurchase}
                    className="w-full py-4 md:py-0 bg-[#ffffff] text-[#1F1B0F] rounded-2xl text-xl font-black uppercase transition-colors shadow-lg"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
              :
              <button
                onClick={confirmPurchase}
                className="w-full py-4 md:py-0 bg-gray-100 text-[#1F1B0F] rounded-2xl text-xl font-black uppercase"
              >
                Pay Now
              </button>
            }
          </div>
        </div>
      )}


    </div>
  );
};