import { useEffect, useState } from "react"
import { getMetalPrice } from "@/api/gold"
import { Shield, Zap, Clock, Ticket } from "lucide-react"
import { instantBuyGold } from "@/api/InstantGold"
import { InstantPurchaseView } from "./-components/InstantPurchaseView"
import { PurchaseStatusModal } from "./-components/PurchaseStatusModal"
import { getProfile } from "@/api/profile"

type GoldPurity = "24K" | "22K" | "18K"

interface Props {
  purity: GoldPurity
  onRefresh: () => Promise<void> | void
  livePrice: number | null
  isCoupon: number
  isCouponApplied: boolean
  onApplyCoupon: () => void
  onRemoveCoupon: () => void
}


export default function InstantSaving({ purity, livePrice, onRefresh, isCoupon, isCouponApplied, onApplyCoupon, onRemoveCoupon }: Props) {
  const [localPrice, setLocalPrice] = useState<number | "">(10)
  const [isProcessing, setIsProcessing] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalStatus, setModalStatus] = useState<"SUCCESS" | "ERROR">("SUCCESS")
  const [livePricePerGram, setLivePricePerGram] = useState<number | null>(null)
  const [points, setPoints] = useState<number | null>(null);

  /* ✅ SAFE grams calculation */
  const calculatedGrams =
    localPrice && livePrice && livePrice > 0
      ? (Number(localPrice) / Number(livePrice)).toFixed(4)
      : "0.0000"

  const handlePurchase = async () => {
    if (!localPrice || Number(localPrice) <= 0) return

    try {
      setIsProcessing(true)
      const res = await instantBuyGold(Number(localPrice), purity)
      await onRefresh()
      setModalStatus(res?.success ? "SUCCESS" : "ERROR")
      setModalOpen(true)
    } catch (error) {
      console.error("Instant gold purchase failed", error)
      setModalStatus("ERROR")
      setModalOpen(true)
    } finally {
      setIsProcessing(false)
    }
  }

  /* ✅ PROD-SAFE live price fetch */
  useEffect(() => {
    const fetchLivePrice = async () => {
      try {
        const res = await getMetalPrice()
        const data = res?.data

        const res2 = await getProfile()
        const points = res2.wallet.total_points;

        if (!data) {
          console.error("Gold price API returned no data")
          setLivePricePerGram(null)
          return
        }

        const priceMap: Record<GoldPurity, number> = {
          "24K": Number(data.price_per_gram_gold24K),
          "22K": Number(data.price_per_gram_gold22K),
          "18K": Number(data.price_per_gram_gold18K),
        }

        const price = priceMap[purity]

        if (!price || isNaN(price)) {
          console.error("Invalid gold price", {
            purity,
            priceMap,
            rawData: data,
          })
          setLivePricePerGram(null)
          return
        }

        setPoints(points)
        setLivePricePerGram(price)
      } catch (err) {
        console.error("Failed to fetch gold price", err)
        setLivePricePerGram(null)
      }
    }

    fetchLivePrice()
  }, [purity])

  return (
    <div className=" text-white">
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {isCoupon ?
          <div className="lg:hidden bg-white/3 border-3 border-dashed border-yellow-400/50 rounded-3xl p-4 flex flex-col items-start justify-center gap-2 group cursor-pointer transition-colors">
            <div className="w-full flex justify-between items-center">
              <div className="flex text-yellow-200 justify-center gap-1 items-center">
                <Ticket size={25} />
                {isCouponApplied ?
                  <h4 className="text-yellow-200 font-bold text-sm leading-tight">
                    Applied
                  </h4> :
                  <h4 className="text-yellow-200 font-bold text-sm leading-tight">
                    Best Offer
                  </h4>}
              </div>
              {isCouponApplied ?
                <div onClick={onRemoveCoupon} className="text-yellow-200 bg-black/30 self-start h-fit px-4 py-1 rounded-xl font-light text-xs">Remove</div> :
                <div onClick={onApplyCoupon} className="  text-emerald-500 h-fit px-4 py-1 rounded-xl self-start font-black text-xs">Apply</div>
              }
            </div>
            <p className="text-xs text-yellow-200">
              Use coupon to save more on Instant buy
            </p>
          </div>
          : ""}
        <div className="lg:col-span-7">
          <InstantPurchaseView
            purity={purity}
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

        <div className="space-y-6 lg:col-span-5">

          {isCoupon ?
            <div className="hidden relative bg-white/3 border-3 border-dashed border-yellow-400/50 rounded-3xl p-4 lg:flex flex-col items-start justify-center gap-2 group cursor-pointer transition-colors">
              <div className="w-full flex justify-between items-center">
                <div className="flex text-yellow-200 justify-center gap-1 items-center">
                  <Ticket size={25} />
                  {isCouponApplied ?
                    <h4 className="text-yellow-200 font-bold text-sm leading-tight">
                      Applied
                    </h4> :
                    <h4 className="text-yellow-200 font-bold text-sm leading-tight">
                      Best Offer
                    </h4>}
                </div>
                {isCouponApplied ?
                  <div onClick={onRemoveCoupon} className="text-yellow-200 bg-black/30 self-start h-fit px-4 py-1 rounded-xl font-light text-xs">Remove</div> :
                  <div onClick={onApplyCoupon} className="  text-emerald-500 h-fit px-4 py-1 rounded-xl self-start font-black text-xs">Apply</div>
                }
              </div>
              <p className="text-xs text-yellow-200">
                Use coupon to save more on Instant buy
              </p>
            </div>
            : ""}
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
                <div className="w-12 h-12 bg-yellow-400/10 border border-indigo-500/20 rounded-xl flex items-center justify-center text-yellow-400">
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
        purity={purity}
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
