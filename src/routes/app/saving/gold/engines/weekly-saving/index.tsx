import { useEffect, useState, useCallback } from "react"
import { Shield, Zap, Calendar } from "lucide-react"
import { useNavigate } from "@tanstack/react-router"

// Internal Components
import { WeeklyIdleView } from "./-components/WeeklyIdleView"
import { WeeklyActiveView } from "./-components/WeeklyActiveView"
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
  onRefresh?: () => Promise<void> | void
  setHeaderAction: (node: React.ReactNode) => void
  isCoupon: number
  isCouponApplied: boolean
  onApplyCoupon: ()=> void
  onRemoveCoupon: ()=> void
}

export default function WeeklySaving({ purity, onRefresh, livePrice, setHeaderAction,}: Props) {
  const [sipStatus, setSipStatus] = useState<SipStatus>("IDLE")
  const [localPrice, setLocalPrice] = useState<number | "">(10)
  const [weekStreak, setWeekStreak] = useState(0)
  const [sipId, setSipId] = useState<number | null>(null)

  const navigate = useNavigate()

  // Modal States
  const [pauseOpen, setPauseOpen] = useState(false)
  const [stopOpen, setStopOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [insufficientOpen, setInsufficientOpen] = useState(false)

  /* ================= SYNC WEEKLY SIP ================= */

  const syncWeeklySip = useCallback(async () => {
    try {
      const res = await getMyGoldSips()
      const purityKey = `gold${purity.toLowerCase()}` as "gold24k" | "gold22k" | "gold18k"
      const weeklySips = res.data?.data?.[purityKey]?.["WEEKLY"] || []
      const weeklySip = weeklySips[0]

      if (!weeklySip || weeklySip.status === "STOPPED") {
        setSipStatus("IDLE")
        setSipId(null)
        setWeekStreak(0)
        return
      }

      setSipId(weeklySip.sip_id)
      setLocalPrice(weeklySip.amount_per_cycle)
      setWeekStreak(weeklySip.current_streak ?? 0)
      setSipStatus(weeklySip.status as SipStatus)
    } catch (err) {
      console.error("Failed to sync Weekly Gold SIP", err)
    }
  }, [purity])

  useEffect(() => {
    syncWeeklySip()
    const interval = setInterval(syncWeeklySip, 60000)
    return () => clearInterval(interval)
  }, [syncWeeklySip])

  /* ================= ACTIONS ================= */

  const handleCreateSip = async () => {
    if (!localPrice) return
    try {
      const res = await createGoldSip("WEEKLY", Number(localPrice), purity)
      const createdSip: GoldSipItem = res.data.data

      setSipId(createdSip.sip_id)
      setSipStatus("ACTIVE")
      setWeekStreak(0)
      setSuccessOpen(true)
      await onRefresh?.()
    } catch (err: any) {
      const errorMsg = err.response?.data?.message?.toLowerCase() || ""
      if (errorMsg.includes("insufficient") || err.response?.status === 402) {
        setInsufficientOpen(true)
      } else {
        console.error("Create Weekly Gold SIP failed", err)
      }
    }
  }

  const handlePause = async () => {
    if (!sipId) return
    try {
      await pauseGoldSip(sipId)
      setSipStatus("PAUSED")
      setPauseOpen(false)
      await onRefresh?.()
    } catch (err) {
      console.error("Pause Weekly Gold SIP failed", err)
    }
  }

  const handleResume = async () => {
    if (!sipId) return
    try {
      await resumeGoldSip(sipId)
      setSipStatus("ACTIVE")
      await onRefresh?.()
    } catch (err) {
      console.error("Resume Weekly Gold SIP failed", err)
    }
  }

  const handleStop = async () => {
    if (!sipId) return
    try {
      await stopGoldSip(sipId)
      setSipStatus("IDLE")
      setSipId(null)
      setLocalPrice("")
      setWeekStreak(0)
      setStopOpen(false)
      await onRefresh?.()
    } catch (err) {
      console.error("Stop Weekly Gold SIP failed", err)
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
            <WeeklyIdleView
              localPrice={localPrice}
              purity={purity}
              setLocalPrice={setLocalPrice}
              handleActivate={handleCreateSip}
              livePrice={livePrice}
            />
          ) : (
            <WeeklyActiveView
              sipStatus={sipStatus}
              activeSipAmount={Number(localPrice)}
              weekStreak={weekStreak}
            />
          )}
        </div>

        {/* Info Column */}
        <div className="space-y-6 lg:col-span-5">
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
              Weekly Discipline
            </h3>

            {[
              { icon: <Shield />, title: "Secure", desc: "Fully insured holdings." },
              { icon: <Zap />, title: "Automated", desc: "Runs every week." },
              { icon: <Calendar />, title: "Predictable", desc: "Scheduled investment." },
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