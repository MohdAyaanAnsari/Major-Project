import { Check, AlertCircle, RefreshCcw } from "lucide-react";

type GoldPurity = "24K" | "22K" | "18K"

interface StatusModalProps {
  isOpen: boolean
  onClose: () => void
  status: "SUCCESS" | "ERROR"
  amount: number
  goldGrams: string
  purity: GoldPurity        // 👈 add this
  onRetry?: () => void
}


export const PurchaseStatusModal = ({
  isOpen,
  onClose,
  status,
  amount,
  goldGrams,
  purity,
  onRetry,
}: StatusModalProps) => {
  if (!isOpen) return null;
  const isSuccess = status === "SUCCESS";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 backdrop-blur-md animate-in fade-in duration-300" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#3A2A5E] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <div className="p-8 pt-12 text-center space-y-6">

          {/* Status Icon */}
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg ${isSuccess ? "bg-yellow-400 shadow-[#4B3774]/20" : "bg-red-500 shadow-red-500/20"
            }`}>
            {isSuccess ? <Check size={40} className="text-white stroke-[3]" /> : <AlertCircle size={40} className="text-white" />}
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">
              {isSuccess ? "Purchase Success" : "Purchase Failed"}
            </h2>
            <p className="text-indigo-300 text-[10px] font-black uppercase tracking-[0.2em]">
              {/* {isSuccess ? `TXN ID: #GOLD-${Math.floor(Math.random() * 90000)}` : "Payment Error"} */}
              {isSuccess ? `` : "Payment Error"}
            </p>
          </div>

          {isSuccess ? (
            <div className="bg-white/5 border border-white/5 rounded-3xl p-6 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                  Gold Added ({purity})
                </span>
                <span className="text-xl font-black italic text-yellow-400">
                  {goldGrams}g
                </span>
              </div>

              <div className="h-px bg-white/10" />
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Amount Paid</span>
                <span className="text-xl font-black italic text-white">₹{amount.toLocaleString()}</span>
              </div>
            </div>
          ) : (
            <div className="bg-red-500/5 border border-red-500/10 rounded-3xl p-6">
              <p className="text-sm text-red-200 font-medium">Insufficient balance or bank server down. Please try again.</p>
            </div>
          )}

          <div className="space-y-3 pt-2">
            {isSuccess ? (
              <div className="grid grid-cols-1 gap-3">
                {/* <button className="flex items-center justify-center gap-2 py-4 bg-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-300">
                  <Share2 size={14} /> Share
                </button> */}
                <button onClick={onClose} className="py-4 cursor-pointer bg-yellow-400 text-gray-600 rounded-2xl text-[12px] font-black uppercase tracking-widest">
                  Done
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                <button onClick={onRetry} className="w-full py-5 cursor-pointer bg-white text-indigo-950 rounded-2xl font-black uppercase italic tracking-widest flex items-center justify-center gap-2">
                  <RefreshCcw size={18} /> Try Again
                </button>
                <button onClick={onClose} className="w-full py-2 cursor-pointer text-gray-500 font-black uppercase text-[10px] tracking-widest">
                  Dismiss
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};