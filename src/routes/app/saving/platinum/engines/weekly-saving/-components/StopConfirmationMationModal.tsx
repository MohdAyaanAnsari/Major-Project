import { AlertTriangle, X } from "lucide-react";

interface StopModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const StopConfirmationModal = ({ isOpen, onClose, onConfirm }: StopModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-6">
      <div className="absolute inset-0 backdrop-blur-md" onClick={onClose} />

      <div className="relative bg-[#3A2A5E] border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/5 rounded-full transition-colors">
          <X size={20} className="text-gray-500" />
        </button>

        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 bg-red-500/10 rounded-4xl flex items-center justify-center text-red-500 border border-red-500/20">
            <AlertTriangle size={40} />
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter">
              Stop Weekly SIP?
            </h3>
            <p className="text-sm text-gray-400 font-medium leading-relaxed px-4">
              By stopping your weekly growth plan, you lose the <span className="text-[#9F7AEA] font-bold italic">compound velocity</span> and your automated platinum accumulation will cease.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full pt-4">
            <button
              onClick={onClose}
              className="py-4 cursor-pointer bg-white/5 hover:bg-white/10 rounded-2xl font-black uppercase text-xs transition-colors"
            >
              Keep Saving
            </button>
            <button
              onClick={onConfirm}
              className="py-4 cursor-pointer bg-red-600 hover:bg-red-500 rounded-2xl font-black uppercase text-xs shadow-lg shadow-red-900/20 transition-colors"
            >
              Stop SIP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
