import { useState, useRef, useEffect } from "react"
import { EllipsisVertical, Pause, Play, X, Edit, Square } from "lucide-react"

interface Props {
  sipStatus: "ACTIVE" | "PAUSED" | "IDLE" | "STOPPED"
  onPause: () => void
  onResume: () => void | Promise<void>
  onStop: () => void
  variant?: "gold" | "silver"
}

export const ManageSipMenu = ({
  sipStatus,
  onPause,
  onResume,
  onStop,
  variant = "silver",
}: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const isGold = variant === "gold"

  const themeClasses = {
    trigger: isGold
      ? "text-gray-400 hover:text-gray-300"
      : "text-[#C084FC] hover:text-[#8B38DF]",
    resumeBtn: isGold
      ? "bg-yellow-400 text-black hover:bg-yellow-500"
      : "bg-[#4B3774] text-white hover:bg-[#7C5CC4]",
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
  }, [isModalOpen])

  return (
    <>
      {/* ===== Three Dot Menu Trigger ===== */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsMenuOpen((p) => !p)}
          className={`p-2 rounded-xl transition-all active:scale-95 cursor-pointer ${themeClasses.trigger}`}
        >
          <EllipsisVertical size={24} />
        </button>

        {/* Dropdown Popover */}
        <div
          className={`absolute right-0 mt-3 z-50 transition-all duration-200 ease-out ${
            isMenuOpen
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 -translate-y-2 pointer-events-none"
          }`}
        >
          <div className="bg-[#3A2A5E] border border-white/10 p-3 rounded-2xl shadow-2xl min-w-[180px]">
            <button
              onClick={() => {
                setIsMenuOpen(false)
                setIsModalOpen(true)
              }}
              className="w-full py-3 cursor-pointer rounded-xl font-black text-[10px] tracking-widest uppercase bg-white text-black hover:bg-gray-200 transition-colors"
            >
              Manage SIP
            </button>
          </div>
        </div>
      </div>

      {/* ===== Management Modal ===== */}
      {isModalOpen && (
        <div className="min-h-screen fixed inset-0 z-[100] flex items-center justify-center p-6">
          {/* Backdrop with Blur */}
          <div
            className="absolute inset-0 backdrop-blur-md animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Card */}
          <div className="relative bg-[#3A2A5E] border border-white/10 w-full max-w-sm rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4 duration-300">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 p-2 hover:bg-white/5 rounded-full transition-colors cursor-pointer"
            >
              <X size={20} className="text-white/40" />
            </button>

            <div className="flex flex-col items-center text-center space-y-6">
              {/* Decorative Icon */}
              <div className="w-16 h-16 rounded-3xl flex items-center justify-center border border-white/10 bg-white/5 text-white/80">
                <Edit size={28} />
              </div>

              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tight text-white">
                  Manage SIP
                </h3>
                <p className="text-sm text-white/50 mt-2">
                  Choose an action for your current SIP plan.
                </p>
              </div>

              {/* Action Grid */}
              <div className="grid grid-cols-2 gap-3 w-full pt-2">
                {sipStatus === "ACTIVE" ? (
                  <button
                    onClick={() => {
                      onPause()
                      setIsModalOpen(false)
                    }}
                    className="py-4 flex gap-2 justify-center items-center rounded-2xl font-black uppercase text-xs bg-white text-black hover:bg-gray-200 transition cursor-pointer"
                  >
                    <Pause size={14} fill="currentColor" /> Pause
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      if (sipStatus !== "STOPPED") {
                        onResume()
                        setIsModalOpen(false)
                      }
                    }}
                    disabled={sipStatus === "STOPPED"}
                    className={`py-4 flex justify-center items-center gap-2 rounded-2xl font-black uppercase text-xs transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${themeClasses.resumeBtn}`}
                  >
                    <Play size={14} fill="currentColor" /> 
                    {sipStatus === "STOPPED" ? "Stopped" : "Resume"}
                  </button>
                )}

                <button
                  onClick={() => {
                    onStop()
                    setIsModalOpen(false)
                  }}
                  disabled={sipStatus === "STOPPED"}
                  className="py-4 flex justify-center gap-2 items-center rounded-2xl font-black uppercase text-xs bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 disabled:opacity-20 disabled:cursor-not-allowed transition cursor-pointer"
                >
                  <Square size={14} fill="currentColor" /> Stop
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}