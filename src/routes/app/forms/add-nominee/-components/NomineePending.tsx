import { FileClock, Loader2 } from "lucide-react";

export const NomineePending = () => {
  return (
    <div className="max-w-xl mt-20 mx-auto relative group p-4">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500/10 to-emerald-500/20 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000" />
      <div className="relative bg-white/5 backdrop-blur-2xl border border-white/10 p-10 rounded-3xl text-center shadow-2xl">
        <div className="relative mx-auto w-20 h-20 mb-6">
          <div className="absolute inset-0 bg-yellow-400/20 rounded-full animate-ping" />
          <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-yellow-500/10 border border-yellow-500/30">
            <FileClock className="text-yellow-400 w-10 h-10" />
          </div>
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-white italic ">Nominee KYC Under Review</h2>
        <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto mt-4 font-medium  tracking-tight">
          Our compliance team is currently verifying the nominee's documents.
        </p>
        <div className="flex items-center justify-center gap-2 mt-8 text-yellow-400/60 text-xs font-bold  tracking-widest">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Verification in progress</span>
        </div>
      </div>
    </div>
  );
};
