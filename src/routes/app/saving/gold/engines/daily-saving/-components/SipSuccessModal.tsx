import { CheckCircle, X, Sparkles } from "lucide-react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
}

export const SipSuccessModal = ({ isOpen, onClose, amount }: SuccessModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#3A2A5E] border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/5 rounded-full">
          <X size={20} className="text-gray-500" />
        </button>

        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 border border-green-500/20">
            <CheckCircle size={32} />
          </div>

          <h3 className="text-2xl font-black italic uppercase">SIP Activated</h3>
          <p className="text-sm text-gray-400">
            ₹{amount.toLocaleString()} will now be invested daily in digital gold.
          </p>

          <div className="flex items-center gap-2 text-[#9F7AEA] font-black text-xs uppercase tracking-widest">
            <Sparkles size={16} /> Discipline Builds Empires
          </div>

          <button
            onClick={onClose}
            className="w-full py-4 cursor-pointer bg-[#4B3774] rounded-2xl font-black uppercase text-xs hover:bg-[#7C5CC4] transition-colors"
          >
            Let’s Grow 
          </button>
        </div>
      </div>
    </div>
  );
};
