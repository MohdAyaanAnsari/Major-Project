import { useEffect, useState, useCallback } from "react"
import { Shield, Zap, CalendarDays } from "lucide-react"
import { useNavigate } from "@tanstack/react-router"

// Internal Components
import { MonthlyIdleView } from "./-components/MonthlyIdleView"
import { MonthlyActiveView } from "./-components/MonthlyActiveView"
import { PauseConfirmationModal } from "./-components/PauseConfirmationModal"
import { SipSuccessModal } from "./-components/SipSuccessModal"
import { StopConfirmationModal } from "./-components/StopConfirmationModal"
import { InsufficientFundsModal } from "./-components/InsufficientFundsModal"
import { ManageSipMenu } from "./-components/ManageSipMenu"

import {
  createGoldSip,
  pauseGoldSip,
  resumeGoldSip,
  stopGoldSip,
  getMyGoldSips,
  GoldSipItem,
} from "@/api/GoldSip"

type SipStatus = "IDLE" | "ACTIVE" | "PAUSED"
type GoldPurity = "24K" | "22K" | "18K"

interface Props {
  livePrice: number | null
  purity: GoldPurity
  onRefresh: () => Promise<void> | void
  setHeaderAction: (node: React.ReactNode) => void
  isCoupon: number
  isCouponApplied: boolean
  onApplyCoupon: ()=> void
  onRemoveCoupon: ()=> void
}

export default function MonthlySaving({ purity, onRefresh, livePrice, setHeaderAction, }: Props) {
  const [sipStatus, setSipStatus] = useState<SipStatus>("IDLE")
  const [localPrice, setLocalPrice] = useState<number | "">(10)
  const [monthStreak, setMonthStreak] = useState(0)
  const [sipId, setSipId] = useState<number | null>(null)
  const navigate = useNavigate()

  // Modal States
  const [pauseOpen, setPauseOpen] = useState(false)
  const [stopOpen, setStopOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [insufficientOpen, setInsufficientOpen] = useState(false)

  /* ================= SYNC MONTHLY SIP ================= */

  const syncMonthlySip = useCallback(async () => {
    try {
      const res = await getMyGoldSips()
      const purityKey = `gold${purity.toLowerCase()}` as "gold24k" | "gold22k" | "gold18k"
      const monthlySips = res.data?.data?.[purityKey]?.["MONTHLY"] || []
      const monthlySip = monthlySips[0]

      if (!monthlySip || monthlySip.status === "STOPPED") {
        setSipStatus("IDLE")
        setSipId(null)
        setMonthStreak(0)
        return
      }

      setSipId(monthlySip.sip_id)
      setLocalPrice(monthlySip.amount_per_cycle)
      setMonthStreak(monthlySip.current_streak ?? 0)
      setSipStatus(monthlySip.status as SipStatus)
    } catch (err) {
      console.error("Failed to sync Monthly Gold SIP", err)
    }
  }, [purity])

  useEffect(() => {
    syncMonthlySip()
    const interval = setInterval(syncMonthlySip, 60000)
    return () => clearInterval(interval)
  }, [syncMonthlySip])

  /* ================= ACTIONS ================= */

  const handleCreate = async () => {
    if (!localPrice) return
    try {
      const res = await createGoldSip("MONTHLY", Number(localPrice), purity)
      const createdSip: GoldSipItem = res.data.data
      setSipId(createdSip.sip_id)
      setSipStatus("ACTIVE")
      setMonthStreak(0)
      setSuccessOpen(true)
      await onRefresh()
    } catch (err: any) {
      const errorMsg = err.response?.data?.message?.toLowerCase() || ""
      if (errorMsg.includes("insufficient") || err.response?.status === 402) {
        setInsufficientOpen(true)
      } else {
        console.error("Create Monthly SIP failed", err)
      }
    }
  }

  const handlePause = async () => {
    if (!sipId) return
    try {
      await pauseGoldSip(sipId)
      setSipStatus("PAUSED")
      setPauseOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Pause Monthly SIP failed", err)
    }
  }

  const handleResume = async () => {
    if (!sipId) return
    try {
      await resumeGoldSip(sipId)
      setSipStatus("ACTIVE")
      await onRefresh()
    } catch (err) {
      console.error("Resume Monthly SIP failed", err)
    }
  }

  const handleStop = async () => {
    if (!sipId) return
    try {
      await stopGoldSip(sipId)
      setSipStatus("IDLE")
      setSipId(null)
      setLocalPrice("")
      setMonthStreak(0)
      setStopOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Stop Monthly SIP failed", err)
    }
  }

  /* ================= HEADER PORTAL ================= */

  useEffect(() => {
    if (sipStatus !== "IDLE") {
      setHeaderAction(
        <ManageSipMenu
          sipStatus={sipStatus}
          onPause={() => setPauseOpen(true)}
          onResume={handleResume}
          onStop={() => setStopOpen(true)}
          variant="gold"
        />
      )
    } else {
      setHeaderAction(null)
    }
    return () => setHeaderAction(null)
  }, [sipStatus, purity, setHeaderAction, sipId])

  /* ================= UI ================= */

  return (
    <div className="text-white pb-10">
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          {sipStatus === "IDLE" ? (
            <MonthlyIdleView
              localPrice={localPrice}
              purity={purity}
              setLocalPrice={setLocalPrice}
              handleActivate={handleCreate}
              livePrice={livePrice}
            />
          ) : (
            <MonthlyActiveView
              sipStatus={sipStatus}
              activeSipAmount={Number(localPrice)}
              monthStreak={monthStreak}
            />
          )}
        </div>

        {/* Strategy Sidebar */}
        <div className=" lg:col-span-5 space-y-6">
          {/* {sipStatus === "IDLE" && isCoupon ?
            <div className="bg-white/3 border border-white/5 rounded-3xl p-4 flex items-center justify-between group cursor-pointer transition-colors">
              <div className="text-yellow-400"><Ticket size={25} /></div>
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="text-yellow-400 font-bold text-sm leading-tight">
                    Silver Coupon Unlocked
                  </h4>
                  <p className="text-xs text-gray-400">
                    Apply coupon & save extra on Gold buy
                  </p>
                </div>
              </div>
              {isCouponApplied?
              <div onClick={onRemoveCoupon} className="bg-yellow-400 h-fit px-4 py-1 rounded-xl font-black text-[#1F1B0F]">Remove</div> :
              <div onClick={onApplyCoupon} className="bg-yellow-400 h-fit px-4 py-1 rounded-xl font-black text-[#1F1B0F]">Apply</div> }
            </div>
            : ""} */}
          <div className="hidden md:block bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-8">
            <h3 className="text-lg font-black italic uppercase border-b border-white/10 pb-4 text-yellow-400">
              Monthly Strategy
            </h3>

            {[
              { icon: <Shield />, title: "Secure", desc: "Backed by insured vaults." },
              { icon: <Zap />, title: "Automated", desc: "Runs once a month." },
              { icon: <CalendarDays />, title: "Long-term", desc: "Perfect for wealth building." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-yellow-400/10 border border-yellow-400/20 rounded-xl flex items-center justify-center text-yellow-400">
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

      {/* MODALS */}
      <InsufficientFundsModal
        isOpen={insufficientOpen}
        onClose={() => setInsufficientOpen(false)}
        onDeposit={() => {
          setInsufficientOpen(false)
          navigate({ to: "/app/forms/deposit" })
        }}
      />
      <PauseConfirmationModal
        isOpen={pauseOpen}
        onClose={() => setPauseOpen(false)}
        onConfirm={handlePause}
      />
      <StopConfirmationModal
        isOpen={stopOpen}
        onClose={() => setStopOpen(false)}
        onConfirm={handleStop}
      />
      <SipSuccessModal
        isOpen={successOpen}
        onClose={() => setSuccessOpen(false)}
        amount={Number(localPrice)}
      />
    </div>
  )
}