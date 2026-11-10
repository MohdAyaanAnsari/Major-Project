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
      ? "text-gray-400 hover:text-gray-400"
      : "text-[#C084FC] hover:text-white",
    resumeBtn: isGold
      ? "bg-yellow-400 text-black hover:bg-yellow-500"
      : "bg-[#4B3774] text-white hover:bg-[#7C5CC4]",
  }

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  return (
    <>
      {/* ===== Three Dot Menu ===== */}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsMenuOpen((p) => !p)}
          className={`p-2 rounded-xl transition-all active:scale-95 ${themeClasses.trigger}`}
        >
          <EllipsisVertical size={24} />
        </button>

        {/* Dropdown */}
        <div
          className={`absolute right-0 mt-3 z-50 transition-all ${isMenuOpen
              ? "opacity-100 scale-100"
              : "opacity-0 scale-95 pointer-events-none"
            }`}
        >
          <div className="bg-[#3A2A5E] border border-white/10 p-3 rounded-2xl shadow-2xl min-w-[180px]">
            <button
              onClick={() => {
                setIsMenuOpen(false)
                setIsModalOpen(true)
              }}
              className="w-full py-3 rounded-xl font-black text-xs uppercase bg-white text-black hover:bg-gray-200 transition"
            >
              Manage SIP
            </button>
          </div>
        </div>
      </div>

      {/* ===== Modal ===== */}
      {isModalOpen && (
        <div className="min-h-screen backdrop-blur-md fixed inset-0 z-100 flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 animate-in fade-in duration-300"
            onClick={() => setIsModalOpen(false)}
          />

          {/* Modal Card */}
          <div className="relative bg-[#3A2A5E] border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Close */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-6 top-6 p-2 hover:bg-white/5 rounded-full"
            >
              <X size={20} className="text-white/60" />
            </button>

            {/* Content */}
            <div className="flex  flex-col items-center text-center space-y-6">
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10">
                <Edit size={25} />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-black italic uppercase">
                Manage SIP
              </h3>

              {/* Subtitle */}
              <p className="text-sm text-white/60">
                Choose what you want to do with your SIP.
              </p>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3 w-full pt-4">
                {sipStatus === "ACTIVE" ? (
                  <button
                    onClick={() => {
                      onPause()
                      setIsModalOpen(false)
                    }}
                    className="py-4 flex gap-2 justify-center items-center rounded-2xl font-black uppercase text-sm bg-white text-black hover:bg-gray-200 transition"
                  >
                    <Pause size={15} fill="currentColor" /> Pause
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      onResume()
                      setIsModalOpen(false)
                    }}
                    disabled={sipStatus === "STOPPED"}
                    className={`py-4 flex justify-center items-center gap-2 rounded-2xl font-black uppercase text-xs disabled:opacity-40 ${themeClasses.resumeBtn}`}
                  >
                    <Play size={15} fill="currentColor"/> Resume
                  </button>
                )}

                <button
                  onClick={() => {
                    onStop()
                    setIsModalOpen(false)
                  }}
                  disabled={sipStatus === "STOPPED"}
                  className="py-4 flex justify-center gap-2 items-center rounded-2xl font-black uppercase text-xs bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 disabled:opacity-40 transition"
                >
                 <Square size={15} fill="currentColor"/> Stop
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


    </>
  )
}
