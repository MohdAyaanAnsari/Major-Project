import { useEffect, useState } from "react"
// import { Shield, Zap, Clock } from "lucide-react"

import { SipIdleView } from "./-components/SipIdleView"
import { SipActiveView } from "./-components/SipActiveView"
import { StopConfirmationModal } from "./-components/StopConfirmationModal"
import { PauseConfirmationModal } from "./-components/PauseConfirmationModal"
import { SipSuccessModal } from "./-components/SipSuccessModal"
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
import { Shield, Zap, Clock } from "lucide-react"

interface Props {
  onRefresh: () => Promise<void> | void
  livePrice: number | null
  setHeaderAction: (node: React.ReactNode) => void
  isCoupon: boolean
  isCouponApplied: boolean
  onApplyCoupon: ()=> void
  onRemoveCoupon: ()=> void
}

type SipStatus = "IDLE" | "ACTIVE" | "PAUSED"

export default function DailySilverSaving({
  onRefresh,
  livePrice,
  setHeaderAction,
}: Props) {
  const [sipStatus, setSipStatus] = useState<SipStatus>("IDLE")
  const [localPrice, setLocalPrice] = useState<number | "">(10)
  const [activeSipId, setActiveSipId] = useState<number | null>(null)
  const [dayStreak, setDayStreak] = useState(0)

  const navigate = useNavigate()

  const [pauseOpen, setPauseOpen] = useState(false)
  const [stopOpen, setStopOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [insufficientOpen, setInsufficientOpen] = useState(false)

  /* ---------------- ACTIONS ---------------- */

  const handleActivate = async () => {
    if (!localPrice) return
    const res = await createSilverSip("DAILY", Number(localPrice))
    setActiveSipId(res.data.data.sip_id)
    setSipStatus("ACTIVE")
    setSuccessOpen(true)
    await onRefresh()
  }

  const handlePauseConfirm = async () => {
    if (!activeSipId) return
    await pauseSilverSip(activeSipId)
    setSipStatus("PAUSED")
    setDayStreak(0)
    setPauseOpen(false)
  }

  const handleResume = async () => {
    if (!activeSipId) return
    await resumeSilverSip(activeSipId)
    setSipStatus("ACTIVE")
  }

  const handleStopConfirm = async () => {
    if (!activeSipId) return
    await stopSilverSip(activeSipId)
    setSipStatus("IDLE")
    setActiveSipId(null)
    setLocalPrice("")
    setDayStreak(0)
    setStopOpen(false)
  }

  /* ---------------- HEADER MENU CONTROL ---------------- */

  useEffect(() => {
    if (sipStatus === "ACTIVE" || sipStatus === "PAUSED") {
      setHeaderAction(
        <ManageSipMenu
          sipStatus={sipStatus}
          onPause={() => setPauseOpen(true)}
          onResume={handleResume}
          onStop={() => setStopOpen(true)}
        />
      )
    } else {
      setHeaderAction(null)
    }

    return () => setHeaderAction(null)
  }, [sipStatus])

  /* ---------------- SYNC ---------------- */

  useEffect(() => {
    const sync = async () => {
      const res = await getMySilverSips()
      const sip = res.data?.data?.daily?.[0]

      if (!sip || sip.status === "STOPPED") {
        setSipStatus("IDLE")
        return
      }

      setActiveSipId(sip.sip_id)
      setDayStreak(sip.current_streak ?? 0)
      setLocalPrice(sip.amount_per_cycle)
      setSipStatus(sip.status)
    }

    sync()
  }, [])

  return (
    <div className="text-white pb-10">
      <div className="grid gap-10 px-5 md:px-10 py-10 grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {sipStatus === "IDLE" ? (
            <SipIdleView
              localPrice={localPrice}
              setLocalPrice={setLocalPrice}
              handleActivate={handleActivate}
              livePrice={livePrice}
            />
          ) : (
            <SipActiveView
              sipStatus={sipStatus}
              activeSipAmount={Number(localPrice)}
              dayStreak={dayStreak}
              onPause={() => setPauseOpen(true)}
              onResume={handleResume}
              onStop={() => setStopOpen(true)}
            />
          )}
        </div>

        <div className="lg:col-span-5 space-y-6">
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
            <h3 className="text-lg font-black italic uppercase border-b border-white/10 pb-4">
              SIP Transparency
            </h3>

            {[
              { icon: <Shield />, title: "Secure", desc: "Fully insured holdings." },
              { icon: <Zap />, title: "Automated", desc: "Hands-free investing." },
              { icon: <Clock />, title: "Consistent", desc: "Daily discipline." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-zinc-400/10 border border-zinc-400/20 rounded-xl flex items-center justify-center text-zinc-400">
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
    </div>
  )
}
