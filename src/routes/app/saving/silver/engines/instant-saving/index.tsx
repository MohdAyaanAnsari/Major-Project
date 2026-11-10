import { useEffect, useState } from "react"
import { InstantPurchaseView } from "./-components/InstantPurchaseView"
import { PurchaseStatusModal } from "./-components/PurchaseStatusModal"
import { instantBuySilver } from "@/api/InstantSilver"
import { getMetalPrice } from "@/api/gold"
// Added Ticket and Sparkles for the coupon UI
import { Clock, Shield, Ticket, Zap } from "lucide-react"
import { getProfile } from "@/api/profile"

interface Props {
  livePrice: number | null
  onRefresh: () => Promise<void> | void
  isCoupon: boolean
  isCouponApplied: boolean
  onApplyCoupon: () => void
  onRemoveCoupon: () => void
}

export default function InstantSaving({ livePrice, onRefresh, isCoupon, isCouponApplied, onApplyCoupon, onRemoveCoupon }: Props) {
  const [localPrice, setLocalPrice] = useState<number | "">(10)
  const [isProcessing, setIsProcessing] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalStatus, setModalStatus] = useState<"SUCCESS" | "ERROR">("SUCCESS")
  const [livePricePerGram, setLivePricePerGram] = useState<number | null>(null)
  const [points, setPoints] = useState<number | null>(null);

  const calculatedGrams =
    localPrice && livePrice
      ? (Number(localPrice) / livePrice).toFixed(4)
      : "0.0000"

  const handlePurchase = async () => {
    if (!localPrice) return
    try {
      setIsProcessing(true)
      await instantBuySilver(Number(localPrice))
      await onRefresh()
      setModalStatus("SUCCESS")
      setModalOpen(true)
    } catch (err) {
      setModalStatus("ERROR")
      setModalOpen(true)
    } finally {
      setIsProcessing(false)
    }
  }

  useEffect(() => {
    const fetchPrice = async () => {
      try {
        const res = await getMetalPrice()
        const res2 = await getProfile()

        setPoints(res2.wallet.total_points)
        setLivePricePerGram(res.data.price_per_gram_silver)
      } catch (err) {
        console.error("Failed to fetch silver price", err)
        setLivePricePerGram(null)
      }
    }
    fetchPrice()
  }, [])

  return (
    <div className="text-white pb-10">
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {isCoupon ?
          <div className="lg:hidden bg-white/3 border-3 border-dashed border-white/50 rounded-3xl p-4 flex flex-col items-start justify-center gap-2 group cursor-pointer transition-colors">
            <div className="w-full flex justify-between items-center">
              <div className="flex justify-center gap-1 items-center">
                <Ticket size={25} />
                {isCouponApplied ?
                  <h4 className="text-gray-200 font-bold text-sm leading-tight">
                    Applied
                  </h4> :
                  <h4 className="text-gray-200 font-bold text-sm leading-tight">
                    Best Offer
                  </h4>}
              </div>
              {isCouponApplied ?
                <div onClick={onRemoveCoupon} className="text-gray-200 bg-black/30 self-start h-fit px-4 py-1 rounded-xl font-light text-xs">Remove</div> :
                <div onClick={onApplyCoupon} className="  text-emerald-400 h-fit px-4 py-1 rounded-xl self-start font-black text-xs">Apply</div>
              }
            </div>
            <p className="text-xs text-gray-400">
              Apply coupon & save extra on Silver buy
            </p>
          </div>
          : ""}
        <div className="lg:col-span-7">
          <InstantPurchaseView
            localPrice={localPrice}
            setLocalPrice={setLocalPrice}
            handlePurchase={handlePurchase}
            isProcessing={isProcessing}
            livePricePerGram={livePricePerGram}
            isCouponApplied={isCouponApplied}
            points={points}
            onRemoveCoupon={onRemoveCoupon}
          />
        </div>

        <div className="lg:col-span-5 space-y-6">
          {isCoupon ?
            <div className="hidden bg-white/3 border-3 border-dashed border-white/50 rounded-3xl p-4 lg:flex flex-col items-start justify-center gap-2 group cursor-pointer transition-colors">
              <div className="w-full flex justify-between items-center">
                <div className="flex justify-center gap-1 items-center">
                  <Ticket size={25} />
                  {isCouponApplied ?
                    <h4 className="text-gray-200 font-bold text-sm leading-tight">
                      Applied
                    </h4> :
                    <h4 className="text-gray-200 font-bold text-sm leading-tight">
                      Best Offer
                    </h4>}
                </div>
                {isCouponApplied ?
                  <div onClick={onRemoveCoupon} className="text-gray-200 bg-black/30 self-start h-fit px-4 py-1 rounded-xl font-light text-xs">Remove</div> :
                  <div onClick={onApplyCoupon} className="  text-emerald-500 h-fit px-4 py-1 rounded-xl self-start font-black text-xs">Apply</div>
                }
              </div>
              <p className="text-xs text-gray-400">
                Apply coupon & save extra on Silver buy
              </p>
            </div>
            : ""}

          {/* --- Transaction Trust Section --- */}
          <div className="hidden md:block bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-8">
            <h3 className="text-lg font-black italic uppercase border-b border-white/10 pb-4">
              Transaction Trust
            </h3>

            {[
              { icon: <Shield />, title: "Secure", desc: "Protected assets." },
              { icon: <Zap />, title: "Instant", desc: "Immediate allocation." },
              { icon: <Clock />, title: "Anytime", desc: "24/7 availability." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-[#7C5CC4]/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-[#9F7AEA]">
                  {f.icon}
                </div>
                <div>
                  <h4 className="font-black uppercase text-xs">{f.title}</h4>
                  <p className="text-xs text-gray-400">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <PurchaseStatusModal
        isOpen={modalOpen}
        status={modalStatus}
        amount={Number(localPrice)}
        goldGrams={calculatedGrams}
        onClose={() => {
          setModalOpen(false)
          setLocalPrice("")
        }}
        onRetry={handlePurchase}
      />
    </div>
  )
}