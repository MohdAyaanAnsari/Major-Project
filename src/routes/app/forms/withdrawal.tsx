import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { MoveLeftIcon, Wallet, ArrowUpRight, Landmark, Info, ShieldCheck, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/app/forms/withdrawal")({
  component: WithdrawalForm,
});

function WithdrawalForm() {
  const [amount, setAmount] = useState("");
  const availableBalance = 12450.75; // Example static balance

  return (
    <div className="min-h-screen bg-[#1a003d] text-white font-sans relative overflow-hidden">
      {/* --- BACKGROUND DECORATIVE ELEMENTS --- */}
      <div className="absolute top-[-5%] right-[-5%] w-[60%] h-[50%] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* --- PREMIUM HEADER --- */}
      <header className="flex items-center px-6 py-5 bg-[#1a003d]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Link
              to="/app/dashboard"
              className="p-2 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
            >
              <MoveLeftIcon className="md:w-6 md:h-6 w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
            </Link>
            <div className="ml-4">
              <h1 className="text-lg md:text-xl font-black tracking-tight leading-none uppercase italic">Withdraw Funds</h1>
              <p className="text-[10px] text-purple-400 font-bold uppercase tracking-widest mt-1">Instant Payout Hub</p>
            </div>
          </div>
          <Info className="w-5 h-5 text-gray-500 hidden md:block" />
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto py-10 px-4">
        {/* --- BALANCE OVERVIEW CARD --- */}
        <div className="mb-8 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>
          <div className="relative bg-[#240056] border border-white/10 rounded-[2.5rem] p-8 overflow-hidden">
             <div className="flex justify-between items-start">
               <div>
                 <p className="text-[10px] font-black text-purple-300 uppercase tracking-[0.2em] mb-2">Available for Withdrawal</p>
                 <h2 className="text-3xl md:text-4xl font-black tracking-tighter italic">₹{availableBalance.toLocaleString()}</h2>
               </div>
               <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                 <Wallet className="w-8 h-8 text-purple-400" />
               </div>
             </div>
          </div>
        </div>

        {/* --- WITHDRAWAL FORM --- */}
        <form className="bg-white/[0.03] backdrop-blur-2xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)] rounded-[3rem] p-8 md:p-14 border border-white/10 relative overflow-hidden">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-3 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
              <ArrowUpRight className="text-indigo-400 w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black tracking-tight uppercase italic">Transaction Details</h2>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-0.5">Funds will be credited to your primary bank</p>
            </div>
          </div>

          <div className="space-y-10">
            {/* Amount Input */}
            <div>
              <div className="flex justify-between items-center mb-4 ml-1">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Enter Amount</label>
                <span className="text-[10px] font-black text-purple-400 bg-purple-500/10 px-2 py-1 rounded">INR</span>
              </div>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 rounded-2xl px-6 py-5 text-2xl font-black text-white placeholder-gray-700 focus:bg-white/[0.08] focus:border-purple-500/50 outline-none transition-all"
                  placeholder="0.00"
                />
                <div className="flex gap-2 mt-4">
                  {[0.25, 0.5, 1].map((percent) => (
                    <button
                      key={percent}
                      type="button"
                      onClick={() => setAmount((availableBalance * percent).toFixed(2))}
                      className="text-[10px] font-black px-4 py-2 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-600 hover:border-purple-500 transition-all uppercase tracking-widest"
                    >
                      {percent === 1 ? 'MAX' : `${percent * 100}%`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Bank Info (Display Only) */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center justify-between group hover:border-white/10 transition-all">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-indigo-500/10 rounded-xl">
                  <Landmark className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Destination Bank</p>
                  <p className="font-bold text-sm">HDFC Bank •••• 9901</p>
                </div>
              </div>
              <Link to="/app/profile/portfolio" className="text-[10px] font-black text-purple-400 uppercase tracking-widest hover:underline">Change</Link>
            </div>

            {/* Fees Breakdown */}
            <div className="space-y-3 px-2">
              <div className="flex justify-between text-[11px] font-bold uppercase tracking-wider">
                <span className="text-gray-500">Withdrawal Fee (0.5%)</span>
                <span>- ₹{(Number(amount) * 0.005).toFixed(2)}</span>
              </div>
              <div className="h-[1px] bg-white/5 w-full" />
              <div className="flex justify-between text-sm font-black uppercase italic tracking-widest">
                <span className="text-purple-400">Net Payout Amount</span>
                <span className="text-white">₹{(Number(amount) * 0.995).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-12 space-y-6">
            <div className="flex items-start gap-3 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl p-4">
              <AlertCircle className="text-indigo-400 w-5 h-5 shrink-0" />
              <p className="text-[10px] font-bold text-indigo-200/60 leading-relaxed uppercase tracking-widest">
                Transfers are processed within 2-4 hours. Bank holidays may affect processing times.
              </p>
            </div>

            <button
              type="submit"
              className="group relative w-full py-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.25em] text-xs shadow-2xl shadow-purple-900/40 hover:scale-[1.02] active:scale-95 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              Confirm Withdrawal
            </button>
            
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-green-500/50" />
              <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest">Verified Secure Transaction</span>
            </div>
          </div>
        </form>
      </main>

      <footer className="mt-auto py-10">
         <p className="text-center text-[10px] font-black text-gray-700 uppercase tracking-[0.4em]">
           © 2026 XYZ Gold FinTech Solutions
         </p>
      </footer>
    </div>
  );
}