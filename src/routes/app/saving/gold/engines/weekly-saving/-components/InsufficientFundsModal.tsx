import { AlertCircle } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDeposit: () => void;
}

export const InsufficientFundsModal = ({ isOpen, onClose, onDeposit }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4  backdrop-blur-sm">
      <div className="bg-[#3A2A5E] border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 space-y-6 relative overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 border border-red-500/20">
            <AlertCircle size={32} />
          </div>
        </div>

        <div className="text-center space-y-2">
          <h3 className="text-2xl font-black italic uppercase tracking-tighter">Insufficient Funds</h3>
          <p className="text-gray-400 text-sm font-medium">
            You don't have enough balance in your deposit wallet to start this SIP. Please add funds to continue.
          </p>
        </div>

        <div className="space-y-3">
          <button
            onClick={onDeposit}
            className="w-full py-4 bg-linear-to-r from-[#4B3774] to-[#3B82F6] rounded-xl text-sm font-black uppercase italic hover:scale-[1.02] transition-transform shadow-lg shadow-[#A855F7]/20"
          >
            Deposit Amount
          </button>
          <button
            onClick={onClose}
            className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-sm font-black uppercase italic text-gray-400 hover:bg-white/10 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};