import { Pause, X } from "lucide-react";

interface PauseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>; // ✅ mark as async
}

export const PauseConfirmationModal = ({ isOpen, onClose, onConfirm }: PauseModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#3A2A5E] border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute right-6 top-6 p-2 hover:bg-white/5 rounded-full">
          <X size={20} className="text-gray-500" />
        </button>

        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-500 border border-yellow-500/20">
            <Pause size={32} />
          </div>

          <h3 className="text-2xl font-black italic uppercase">Pause SIP?</h3>
          <p className="text-sm text-gray-400">
            Your wealth SIP will temporarily stop compounding.
          </p>

          <div className="grid grid-cols-2 gap-3 w-full pt-4">
            <button
              onClick={onClose}
              className="py-4 cursor-pointer bg-white/5 rounded-2xl font-black uppercase text-xs hover:bg-white/10 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="py-4 cursor-pointer bg-yellow-500 rounded-2xl font-black uppercase text-xs text-black hover:bg-yellow-400 transition-colors"
            >
              Pause Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
