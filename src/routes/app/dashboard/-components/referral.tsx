import { Link } from "@tanstack/react-router";
import { MoveRightIcon } from "lucide-react";

export default function Referral() {
  return (
    <div className="w-full">
      {/* --- MOBILE VIEW --- */}
      <div className="md:hidden relative overflow-hidden bg-gradient-to-br from-[#2D1B4E]/90 via-[#4A1E6D]/80 to-[#6B21A8]/60 backdrop-blur-xl mt-6 mx-0 px-5 py-5 mb-2 rounded-[2rem] border border-white/20 shadow-[0_15px_35px_rgba(45,27,78,0.5)] group">
        {/* Subtle Background Ambient Orbs */}
        <div className="absolute -top-10 -right-10 w-36 h-36 bg-[#F472B6]/25 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-[#9333EA]/35 rounded-full blur-2xl pointer-events-none" />

        <div className="flex justify-between items-center relative z-10 gap-3">
          <div className="flex flex-col gap-3 max-w-[65%]">
            {/* Tag Badge */}
            <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#F472B6]/20 to-[#E879F9]/20 border border-[#F472B6]/30 text-[#F0ABFC] text-[9px] font-black uppercase tracking-widest backdrop-blur-md w-fit">
              Refer & Earn
            </div>

            <h3 className="text-white font-black text-xl leading-tight tracking-tight drop-shadow">
              Share the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFE066] to-[#FFB703]">
                Wealth.
              </span>
            </h3>

            <p className="text-[#E9D5FF] text-xs leading-relaxed font-semibold">
              Invite friends and earn{" "}
              <span className="text-white font-bold underline decoration-[#FFC527] underline-offset-4">
                100 points
              </span>{" "}
              every time.
            </p>

            <Link
              to="/app/rewards-and-spin/referral"
              className="bg-gradient-to-r from-[#FFE066] via-[#FFC527] to-[#FFB703] hover:brightness-110 text-[#1F1200] flex items-center justify-center w-fit gap-2 px-5 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-[0_8px_20px_rgba(255,183,3,0.35)] active:scale-95 transition-all mt-1"
            >
              Refer Now <MoveRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex justify-end w-[35%] relative">
            <div className="absolute inset-0 bg-[#E879F9]/20 rounded-full blur-xl pointer-events-none" />
            <img
              src="/refer-earn.png"
              alt="Refer and Earn"
              className="w-24 h-24 object-contain relative z-10 drop-shadow-[0_10px_20px_rgba(232,121,249,0.35)] pointer-events-none"
            />
          </div>
        </div>
      </div>

      {/* --- DESKTOP / TABLET VIEW --- */}
      <div className="hidden md:flex w-full items-center justify-between bg-gradient-to-br from-[#2D1B4E]/90 via-[#4A1E6D]/80 to-[#6B21A8]/60 backdrop-blur-xl rounded-[3rem] border border-white/20 shadow-[0_20px_50px_rgba(45,27,78,0.5)] p-12 relative overflow-hidden group hover:shadow-[0_25px_60px_rgba(232,121,249,0.25)] transition-all duration-500 h-full">
        
        {/* Deep Bubblegum & Purple Glow Decoration */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#F472B6]/20 rounded-full blur-[100px] group-hover:bg-[#F472B6]/35 transition-all duration-700 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#9333EA]/35 rounded-full blur-[100px] group-hover:bg-[#A855F7]/50 transition-all duration-700 pointer-events-none" />

        {/* Left Section */}
        <div className="flex flex-col gap-6 z-10 max-w-xl">
          {/* Tag Badge */}
          {/* <div className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-[#F472B6]/20 to-[#E879F9]/20 border border-[#F472B6]/30 text-[#F0ABFC] text-[10px] font-black uppercase tracking-widest backdrop-blur-md shadow-sm w-fit">
            Refer & Earn 100 Points
          </div> */}

          <h3 className="text-white font-black text-4xl lg:text-5xl leading-tight tracking-tighter drop-shadow-md">
            Share & {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFE066] to-[#FFB703]">
              Earn
            </span>{" "}
           every time.
          </h3>

          <p className="text-[#E9D5FF] text-lg leading-relaxed font-semibold">
            Invite your friends to join and stack up rewards straight into your wallet instantly.
          </p>

          <Link
            to="/app/rewards-and-spin/referral"
            className="bg-gradient-to-r from-[#FFE066] via-[#FFC527] to-[#FFB703] hover:brightness-110 text-[#1F1200] w-fit inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 shadow-[0_10px_25px_rgba(255,183,3,0.35)] hover:shadow-[0_12px_30px_rgba(255,183,3,0.5)] active:scale-95"
          >
            Refer Now <MoveRightIcon className="w-5 h-5" />
          </Link>
        </div>

        {/* Right Illustration */}
        <div className="z-10 relative">
          <div className="absolute inset-0 bg-[#E879F9]/25 blur-3xl rounded-full scale-110 group-hover:bg-[#E879F9]/40 transition-all duration-500" />
          <img
            src="/refer-earn.png"
            alt="Refer and Earn"
            className="w-[280px] lg:w-[320px] h-auto object-contain drop-shadow-[0_20px_40px_rgba(232,121,249,0.35)] group-hover:scale-105 group-hover:rotate-3 transition-transform duration-700 relative z-10 pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}