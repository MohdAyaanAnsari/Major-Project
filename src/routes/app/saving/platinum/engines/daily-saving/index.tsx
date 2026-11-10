import { useEffect, useState } from "react"
import { Shield, Zap, Clock } from "lucide-react"

import { SipIdleView } from "./-components/SipIdleView"
import { SipActiveView } from "./-components/SipActiveView"
import { StopConfirmationModal } from "./-components/StopConfirmationModal"
import { PauseConfirmationModal } from "./-components/PauseConfirmationModal"
import { SipSuccessModal } from "./-components/SipSuccessModal"
import { InsufficientFundsModal } from "./-components/InsufficientFundsModal"

import {
  createPlatinumSip,
  pausePlatinumSip,
  resumePlatinumSip,
  stopPlatinumSip,
  getMyPlatinumSips,
} from "@/api/PlatinumSip"
import { useNavigate } from "@tanstack/react-router"

type SipStatus = "IDLE" | "ACTIVE" | "PAUSED"

interface Props {
  onRefresh: () => Promise<void> | void
}

export default function DailyPlatinumSaving({ onRefresh }: Props) {
  const [sipStatus, setSipStatus] = useState<SipStatus>("IDLE")
  const [localPrice, setLocalPrice] = useState<number | "">("")
  const [dayStreak, setDayStreak] = useState<number>(0)
  const [activeSipId, setActiveSipId] = useState<number | null>(null)
  const navigate = useNavigate();
  const [pauseOpen, setPauseOpen] = useState(false)
  const [stopOpen, setStopOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [insufficientOpen, setInsufficientOpen] = useState(false)

  /* -------------------- ACTIVATE -------------------- */
  const handleActivate = async () => {
    if (!localPrice) return

    try {
      const res = await createPlatinumSip("DAILY", Number(localPrice))
      const sipId = res.data?.data?.sip_id
      if (!sipId) throw new Error("No SIP ID")

      setActiveSipId(sipId)
      setSipStatus("ACTIVE")
      setDayStreak(0)
      setSuccessOpen(true)

      await onRefresh()
    } catch (err: any) {
      // Logic for Insufficient Funds Error
      const errorMsg = err.response?.data?.message?.toLowerCase() || ""
      if (errorMsg.includes("insufficient") || err.response?.status === 402) {
        setInsufficientOpen(true)
      } else {
        console.error("Create Platinum SIP failed", err)
      }
    }
  }

  /* -------------------- PAUSE -------------------- */
  const handlePauseConfirm = async () => {
    if (!activeSipId) return

    try {
      await pausePlatinumSip(activeSipId)
      setSipStatus("PAUSED")
      setDayStreak(0) // reset instantly
      setPauseOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Pause Platinum SIP failed", err)
    }
  }

  /* -------------------- RESUME -------------------- */
  const handleResume = async () => {
    if (!activeSipId) return

    try {
      await resumePlatinumSip(activeSipId)
      setSipStatus("ACTIVE")
      await onRefresh()
    } catch (err) {
      console.error("Resume Platinum SIP failed", err)
    }
  }

  /* -------------------- STOP -------------------- */
  const handleStopConfirm = async () => {
    if (!activeSipId) return

    try {
      await stopPlatinumSip(activeSipId)

      setSipStatus("IDLE")
      setActiveSipId(null)
      setLocalPrice("")
      setDayStreak(0)
      setStopOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Stop Platinum SIP failed", err)
    }
  }

  /* -------------------- SYNC FROM API -------------------- */
  useEffect(() => {
    const syncDailySip = async () => {
      try {
        const res = await getMyPlatinumSips()
        const dailySip = res.data?.data?.daily?.[0]

        if (!dailySip || dailySip.status === "STOPPED") {
          setSipStatus("IDLE")
          setActiveSipId(null)
          setLocalPrice("")
          setDayStreak(0)
          return
        }

        setActiveSipId(dailySip.sip_id)
        setLocalPrice(dailySip.amount_per_cycle)
        setDayStreak(dailySip.current_streak ?? 0)

        if (dailySip.status === "ACTIVE") setSipStatus("ACTIVE")
        if (dailySip.status === "PAUSED") setSipStatus("PAUSED")

      } catch (err) {
        console.error("Failed to sync Platinum SIP", err)
      }
    }

    syncDailySip()
    const interval = setInterval(syncDailySip, 100000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="md:min-h-screen text-white pb-10">
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          {sipStatus === "IDLE" ? (
            <SipIdleView
              localPrice={localPrice}
              setLocalPrice={setLocalPrice}
              handleActivate={handleActivate}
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

        <div className="hidden md:block lg:col-span-5">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-8">
            <h3 className="text-lg font-black italic uppercase border-b border-white/10 pb-4">
              SIP Transparency 
            </h3>

            {[
              { icon: <Shield />, title: "Ultra Secure", desc: "Vault-backed platinum." },
              { icon: <Zap />, title: "Automated", desc: "Hands-free investing." },
              { icon: <Clock />, title: "Consistent", desc: "Daily discipline." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-[#7C5CC4]/10 border border-[#4B3774]/20 rounded-xl flex items-center justify-center text-[#1F1B0F]">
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
        onConfirm={handlePauseConfirm}
      />

      <StopConfirmationModal
        isOpen={stopOpen}
        onClose={() => setStopOpen(false)}
        onConfirm={handleStopConfirm}
      />

      <SipSuccessModal
        isOpen={successOpen}
        onClose={() => setSuccessOpen(false)}
        amount={Number(localPrice)}
      />
    </div>
  )
}