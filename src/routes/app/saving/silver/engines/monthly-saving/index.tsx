import { useEffect, useState } from "react"
import { Shield, Zap, CalendarDays } from "lucide-react"

import { MonthlyIdleView } from "./-components/MonthlyIdleView"
import { MonthlyActiveView } from "./-components/MonthlyActiveView"
import { PauseConfirmationModal } from "./-components/PauseConfirmationModal"
import { SipSuccessModal } from "./-components/SipSuccessModal"
import { StopConfirmationModal } from "./-components/StopConfirmationModal"
import { InsufficientFundsModal } from "./-components/InsufficientFundsModal"
import { ManageSipMenu } from "./-components/ManageSipMenu"

import {
  createSilverSip,
  pauseSilverSip,
  resumeSilverSip,
  stopSilverSip,
  getMySilverSips,
} from "@/api/SilverSip"
import { useNavigate } from "@tanstack/react-router"

interface Props {
  onRefresh: () => Promise<void> | void
  livePrice: number | null
  setHeaderAction: (action: React.ReactNode) => void // Received from parent
  isCoupon: boolean
  isCouponApplied: boolean
  onApplyCoupon: ()=> void
  onRemoveCoupon: ()=> void
}

type SipStatus = "IDLE" | "ACTIVE" | "PAUSED"

export default function MonthlySilverSaving({ onRefresh, livePrice, setHeaderAction, }: Props) {
  const [sipStatus, setSipStatus] = useState<SipStatus>("IDLE")
  const [localPrice, setLocalPrice] = useState<number | "">(10)
  const [monthStreak, setMonthStreak] = useState<number>(0)
  const [activeSipId, setActiveSipId] = useState<number | null>(null)
  const navigate = useNavigate();
  // Modal States
  const [pauseOpen, setPauseOpen] = useState(false)
  const [stopOpen, setStopOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [insufficientOpen, setInsufficientOpen] = useState(false)

  /* -------------------- ACTIVATE -------------------- */
  const handleActivate = async () => {
    if (!localPrice) return
    try {
      const res = await createSilverSip("MONTHLY", Number(localPrice))
      const sipId = res.data?.data?.data.sip_id
      if (!sipId) throw new Error("No SIP ID")

      setActiveSipId(sipId)
      setSipStatus("ACTIVE")
      setMonthStreak(0)
      setSuccessOpen(true)
      await onRefresh()
    } catch (err: any) {
      const message = err?.response?.data?.message || ""
      const status = err?.response?.status
      if (status === 400 || status === 402 || message.toLowerCase().includes("insufficient")) {
        setInsufficientOpen(true)
      }
    }
  }

  /* -------------------- PAUSE -------------------- */
  const handlePauseConfirm = async () => {
    if (!activeSipId) return
    try {
      await pauseSilverSip(activeSipId)
      setSipStatus("PAUSED")
      setPauseOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Pause failed", err)
    }
  }

  /* -------------------- RESUME -------------------- */
  const handleResume = async () => {
    if (!activeSipId) return
    try {
      await resumeSilverSip(activeSipId)
      setSipStatus("ACTIVE")
      await onRefresh()
    } catch (err) {
      console.error("Resume failed", err)
    }
  }

  /* -------------------- STOP -------------------- */
  const handleStopConfirm = async () => {
    if (!activeSipId) return
    try {
      await stopSilverSip(activeSipId)
      setSipStatus("IDLE")
      setActiveSipId(null)
      setLocalPrice("")
      setMonthStreak(0)
      setStopOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Stop failed", err)
    }
  }

  /* -------------------- SYNC FROM API -------------------- */
  useEffect(() => {
    const syncMonthlySip = async () => {
      try {
        const res = await getMySilverSips()
        const monthlySip = res.data?.data?.monthly?.[0]

        if (!monthlySip || monthlySip.status === "STOPPED") {
          setSipStatus("IDLE")
          return
        }

        setActiveSipId(monthlySip.sip_id)
        setLocalPrice(monthlySip.amount_per_cycle)
        setMonthStreak(monthlySip.current_streak ?? 0)
        setSipStatus(monthlySip.status as SipStatus)
      } catch (err) {
        console.error("Sync failed", err)
      }
    }
    syncMonthlySip()
  }, [])

  /* -------------------- HEADER PORTAL -------------------- */
  useEffect(() => {
    if (sipStatus !== "IDLE") {
      setHeaderAction(
        <ManageSipMenu
          sipStatus={sipStatus as any}
          onPause={() => setPauseOpen(true)} // Open confirmation modal
          onResume={handleResume}
          onStop={() => setStopOpen(true)}   // Open confirmation modal
        />
      );
    } else {
      setHeaderAction(null);
    }
    // Cleanup on unmount or status change
    return () => setHeaderAction(null);
  }, [sipStatus, setHeaderAction]);

  return (
    <div className="text-white pb-10">
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          {sipStatus === "IDLE" ? (
            <MonthlyIdleView
              localPrice={localPrice}
              setLocalPrice={setLocalPrice}
              handleActivate={handleActivate}
              livePrice={livePrice}
            />
          ) : (
            <MonthlyActiveView
              sipStatus={sipStatus}
              activeSipAmount={Number(localPrice)}
              monthStreak={monthStreak}
              onPause={() => setPauseOpen(true)}
              onResume={handleResume}
              onStop={() => setStopOpen(true)}
            />
          )}
        </div>

        {/* Info Column */}
        <div className="space-y-6 lg:col-span-5">
          {/* {sipStatus === "IDLE" && isCoupon ?
            <div className="bg-white/3 border border-white/5 rounded-3xl p-4 flex items-center justify-between group cursor-pointer transition-colors">
              <div><Ticket size={25} /></div>
              <div className="flex items-center gap-4">
                <div>
                  <h4 className="text-gray-200 font-bold text-sm leading-tight">
                    Silver Coupon Unlocked
                  </h4>
                  <p className="text-xs text-gray-400">
                    Apply coupon & save extra on Silver buy
                  </p>
                </div>
              </div>
              { isCouponApplied ?
              <div onClick={onRemoveCoupon} className="bg-gray-200 h-fit px-4 py-1 rounded-xl font-black text-[#1F1B0F]">Remove</div> :
              <div onClick={onApplyCoupon} className="bg-gray-200 h-fit px-4 py-1 rounded-xl font-black text-[#1F1B0F]">Apply</div>
}
            </div>
            : ""} */}
          <div className="hidden md:block bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-8">
            <h3 className="text-lg font-black italic uppercase border-b border-white/10 pb-4 text-[#C084FC]">
              Monthly Strategy
            </h3>
            {[
              { icon: <Shield />, title: "Secure", desc: "Backed by insured vaults." },
              { icon: <Zap />, title: "Automated", desc: "Runs once a month." },
              { icon: <CalendarDays />, title: "Long-term", desc: "Perfect for wealth building." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#C084FC]">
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
      <PauseConfirmationModal isOpen={pauseOpen} onClose={() => setPauseOpen(false)} onConfirm={handlePauseConfirm} />
      <StopConfirmationModal isOpen={stopOpen} onClose={() => setStopOpen(false)} onConfirm={handleStopConfirm} />
      <SipSuccessModal isOpen={successOpen} onClose={() => setSuccessOpen(false)} amount={Number(localPrice)} />
      <InsufficientFundsModal 
        isOpen={insufficientOpen} 
        onClose={() => setInsufficientOpen(false)} 
        onDeposit={() => navigate({ to: "/app/forms/deposit" })} 
      />
      <InsufficientFundsModal
        isOpen={insufficientOpen}
        onClose={() => setInsufficientOpen(false)}
        onDeposit={() => navigate({ to: "/app/forms/deposit" })}
      />
    </div>
  )
}