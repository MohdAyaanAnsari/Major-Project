import { useEffect, useState } from "react"
import { Shield, Zap, Clock } from "lucide-react"

interface Props {
  livePrice: number | null
  onRefresh: () => Promise<void> | void
}

import { InstantPurchaseView } from "./-components/InstantPurchaseView"
import { PurchaseStatusModal } from "./-components/PurchaseStatusModal"
import { instantBuyPlatinum } from "@/api/InstantPlatinum"
import { getMetalPrice } from "@/api/gold"

export default function InstantSaving({ livePrice, onRefresh }: Props) {
  const [localPrice, setLocalPrice] = useState<number | "">("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalStatus, setModalStatus] = useState<"SUCCESS" | "ERROR">("SUCCESS")
  const [livePricePerGram, setLivePricePerGram] = useState<number | null>(null)

  const calculatedGrams =
    localPrice && livePrice
      ? (Number(localPrice) / livePrice).toFixed(4)
      : "0.0000"

  const handlePurchase = async () => {
    if (!localPrice || Number(localPrice) <= 0) return

    try {
      setIsProcessing(true)

      await instantBuyPlatinum(Number(localPrice))

      await onRefresh()

      setModalStatus("SUCCESS")
      setModalOpen(true)
    } catch (error) {
      console.error("Instant platinum purchase failed", error)
      setModalStatus("ERROR")
      setModalOpen(true)
    } finally {
      setIsProcessing(false)
    }
  }
  useEffect(() => {
    const fetchLivePrice = async () => {
      try {
        const res = await getMetalPrice()
        const data = res.data

        setLivePricePerGram(data.price_per_gram_platinum)
      } catch (err) {
        console.error("Failed to fetch platinum price", err)
        setLivePricePerGram(null)
      }
    }

    fetchLivePrice()
  }, [])



  return (
    <div className="md:min-h-screen text-white pb-10">
      {/* CONTENT */}
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <InstantPurchaseView
            localPrice={localPrice}
            setLocalPrice={setLocalPrice}
            handlePurchase={handlePurchase}
            isProcessing={isProcessing}
             livePricePerGram={livePricePerGram}
          />
        </div>

        <div className="hidden md:block lg:col-span-5">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-8">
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

      {/* STATUS MODAL */}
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
