import { useEffect, useState } from "react"
import { Shield, Zap, Calendar } from "lucide-react"

import { WeeklyIdleView } from "./-components/WeeklyIdleView"
import { WeeklyActiveView } from "./-components/WeeklyActiveView"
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
import { StopConfirmationModal } from "./-components/StopConfirmationMationModal"
import { useNavigate } from "@tanstack/react-router"

interface Props {
  onRefresh: () => Promise<void> | void
}

type SipStatus = "IDLE" | "ACTIVE" | "PAUSED"

export default function WeeklyPlatinumSaving({ onRefresh }: Props) {
  const [sipStatus, setSipStatus] = useState<SipStatus>("IDLE")
  const [localPrice, setLocalPrice] = useState<number | "">("")
  const [weekStreak, setWeekStreak] = useState<number>(0)
  const [activeSipId, setActiveSipId] = useState<number | null>(null)
  const navigate = useNavigate();
  const [pauseOpen, setPauseOpen] = useState(false)
  const [stopOpen, setStopOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)
  const [insufficientOpen, setInsufficientOpen] = useState(false)

  /* ---------------- ACTIVATE ---------------- */
  const handleActivate = async () => {
    if (!localPrice) return

    try {
      const res = await createPlatinumSip("WEEKLY", Number(localPrice))
      const sipId = res.data?.data?.sip_id
      if (!sipId) throw new Error("No SIP ID")

      setActiveSipId(sipId)
      setSipStatus("ACTIVE")
      setWeekStreak(0)
      setSuccessOpen(true)
      await onRefresh()
    } catch (err: any) {
      console.error("Create weekly platinum SIP failed", err)

      const errorMsg = err.response?.data?.message?.toLowerCase() || ""
      const status = err.response?.status

      // Trigger modal for 402 or balance/insufficient error messages
      if (status === 402 || errorMsg.includes("balance") || errorMsg.includes("insufficient")) {
        setInsufficientOpen(true)
      }
    }
  }

  /* ---------------- PAUSE ---------------- */
  const handlePauseConfirm = async () => {
    if (!activeSipId) return

    try {
      await pausePlatinumSip(activeSipId)
      setSipStatus("PAUSED")
      setWeekStreak(0) // 🔥 reset instantly
      setPauseOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Pause weekly platinum SIP failed", err)
    }
  }

  /* ---------------- RESUME ---------------- */
  const handleResume = async () => {
    if (!activeSipId) return

    try {
      await resumePlatinumSip(activeSipId)
      setSipStatus("ACTIVE")
      await onRefresh()
    } catch (err) {
      console.error("Resume weekly platinum SIP failed", err)
    }
  }

  /* ---------------- STOP ---------------- */
  const handleStopConfirm = async () => {
    if (!activeSipId) return

    try {
      await stopPlatinumSip(activeSipId)

      setSipStatus("IDLE")
      setActiveSipId(null)
      setLocalPrice("")
      setWeekStreak(0)
      setStopOpen(false)
      await onRefresh()
    } catch (err) {
      console.error("Stop weekly platinum SIP failed", err)
    }
  }

  /* ---------------- SYNC FROM API ---------------- */
  useEffect(() => {
    const syncWeeklySip = async () => {
      try {
        const res = await getMyPlatinumSips()
        const weeklySip = res.data?.data?.weekly?.[0]

        if (!weeklySip || weeklySip.status === "STOPPED") {
          setSipStatus("IDLE")
          setActiveSipId(null)
          setLocalPrice("")
          setWeekStreak(0)
          return
        }

        setActiveSipId(weeklySip.sip_id)
        setLocalPrice(weeklySip.amount_per_cycle)
        setWeekStreak(weeklySip.current_streak ?? 0)

        if (weeklySip.status === "ACTIVE") setSipStatus("ACTIVE")
        if (weeklySip.status === "PAUSED") setSipStatus("PAUSED")
      } catch (err) {
        console.error("Failed to sync weekly platinum SIP", err)
      }
    }

    syncWeeklySip()
    const interval = setInterval(syncWeeklySip, 100000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="md:min-h-screen text-white pb-10">
      <div className="w-full mx-auto px-5 md:px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          {sipStatus === "IDLE" ? (
            <WeeklyIdleView
              localPrice={localPrice}
              setLocalPrice={setLocalPrice}
              handleActivate={handleActivate}
            />
          ) : (
            <WeeklyActiveView
              sipStatus={sipStatus}
              activeSipAmount={Number(localPrice)}
              weekStreak={weekStreak}
              onPause={() => setPauseOpen(true)}
              onResume={handleResume}
              onStop={() => setStopOpen(true)}
            />
          )}
        </div>

        <div className="hidden md:block lg:col-span-5">
          <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-8">
            <h3 className="text-lg font-black italic uppercase border-b border-white/10 pb-4">
              Weekly Discipline
            </h3>

            {[
              { icon: <Shield />, title: "Secure", desc: "Fully insured holdings." },
              { icon: <Zap />, title: "Automated", desc: "Runs every week." },
              { icon: <Calendar />, title: "Predictable", desc: "Scheduled investment." },
            ].map((f, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-12 h-12 bg-[#7C5CC4]/10 border border-[#7C5CC4]/20 rounded-xl flex items-center justify-center text-[#9F7AEA]">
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

      <InsufficientFundsModal
        isOpen={insufficientOpen}
        onClose={() => setInsufficientOpen(false)}
        onDeposit={() => {
          setInsufficientOpen(false)
          navigate({ to: "/app/forms/deposit" })
        }}
      />
    </div>
  )
}