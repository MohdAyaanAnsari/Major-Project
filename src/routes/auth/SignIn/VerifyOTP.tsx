import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { MailCheck, RefreshCcw, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { verifyPassOtp } from "@/api/authentication";

type OTPSearchParams = {
  signupId?: string;
  email?: string;
};

export const Route = createFileRoute("/auth/SignIn/VerifyOTP")({
  validateSearch: (search: Record<string, unknown>): OTPSearchParams => {
    return {
      signupId: search.signupId as string | undefined,
      email: search.email as string | undefined,
    };
  },
  beforeLoad: ({ search, navigate }) => {
    if (!search.email) {
      throw navigate({
        to: "/auth/SignUp",
        replace: true,
      });
    }
  },
  component: OTPVerifyPage,
});

function OTPVerifyPage() {
  const navigate = useNavigate();
  const { email } = Route.useSearch();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(59);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = async () => {
    try {
      const finalOtp = otp.join("");

      const res = await verifyPassOtp({
        email: email!,
        otp: finalOtp,
      });

      setShowSuccess(true);

      setTimeout(() => {
        navigate({
          to: "/auth/SignIn/ResetPassword",
          search: {
            email: email!,
            token: res.data.resetToken,
          },
          replace: true,
        });
      }, 1000);

    } catch (err: any) {
      setErrorMessage(
        err.response?.data?.message ||
        "The code you entered is incorrect or has expired."
      );
      setShowError(true);
    }
  };



  const handleCloseError = () => {
    setShowError(false);
    setOtp(["", "", "", "", "", ""]); // Reset OTP on error
    inputRefs.current[0]?.focus();
  };

  const handleClose = () => {
    navigate({ to: "/auth/SignIn", replace: true });
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (otp[index] === "" && index > 0) {
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
        inputRefs.current[index - 1]?.focus();
      } else {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pasteData)) return;
    const newOtp = [...otp];
    pasteData.split("").forEach((char, idx) => {
      if (idx < 6) newOtp[idx] = char;
    });
    setOtp(newOtp);
    const focusIdx = Math.min(pasteData.length, 5);
    inputRefs.current[focusIdx]?.focus();
  };

  useLayoutEffect(() => {
    document.title = "OTP Verification | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#3A2A5E] text-white font-sans flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">

      <div className="w-full max-w-xl lg:max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white/2 backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)]">

        {/* LEFT PANEL */}
        <div className="hidden lg:flex relative bg-[#2A1F47] items-center justify-center p-12 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#A855F7]/20 rounded-full blur-[80px]" />
          <div className="relative z-10 text-center">
            <img src="/daily.png" alt="Security" className="w-full max-w-md rounded-4xl  rotate-2 hover:rotate-0 transition-transform duration-700" />
            <div className="mt-12 space-y-4">
              <h1 className="text-4xl font-black uppercase italic tracking-tighter">Confirm <span className="text-[#C084FC]">Identity</span></h1>
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">A secure code has been sent <br /> to your registered email</p>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white/1">
          <div className="w-full max-w-md relative text-center">
            <div className="mb-10">
              <div className="inline-flex p-3 bg-[#A855F7]/10 rounded-2xl border border-[#A855F7]/20 mb-4">
                <MailCheck className="text-[#C084FC] w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black tracking-tighter uppercase italic">OTP Verification</h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2">Verification code sent to <span className="text-[#C084FC] lowercase italic">{email}</span></p>
            </div>

            <div className="flex justify-center gap-2 sm:gap-3 mb-10">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-full max-w-12 aspect-3/4 bg-white/5 border border-white/10 rounded-2xl text-2xl font-black text-center outline-none focus:border-[#A855F7]/50 focus:ring-4 focus:ring-[#A855F7]/10 transition-all text-white"
                />
              ))}
            </div>

            <button
              onClick={handleVerify}
              disabled={otp.join("").length < 6}
              className="w-full py-5 bg-linear-to-r from-[#A855F7] to-[#4B3774] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#A855F7]/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-20"
            >
              Verify OTP <ArrowRight className="w-4 h-4" />
            </button>

            <div className="mt-10">
              {timer > 0 ? (
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Request new code in <span className="text-[#C084FC] text-xs">{timer}s</span></p>
              ) : (
                <button type="button" onClick={() => setTimer(59)} className="flex items-center justify-center gap-2 mx-auto text-[10px] font-black text-[#C084FC] uppercase tracking-[0.2em]">
                  <RefreshCcw className="w-3 h-3" /> Resend Code
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* --- SUCCESS MODAL --- */}
      {showSuccess && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/20 rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#A855F7]/30 blur-[50px] -z-10" />
            <div className="mb-8">
              <div className="inline-flex p-5 bg-[#A855F7]/20 rounded-full border border-white/10 mb-5">
                <CheckCircle2 className="text-white w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black uppercase italic text-white">Success</h3>
              <p className="text-[10px] text-gray-400 font-bold mt-3 uppercase tracking-[0.2em]">Verification Complete</p>
            </div>
            <button onClick={handleClose} className="w-full py-4 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white rounded-2xl font-black uppercase text-[10px]">Continue <ArrowRight className="inline ml-2 w-4 h-4" /></button>
          </div>
        </div>
      )}

      {/* --- ERROR MODAL (Invalid OTP) --- */}
      {showError && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#1F1B0F]/80 backdrop-blur-2xl border border-red-500/20 rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-red-500/20 blur-[50px] -z-10" />
            <div className="mb-8">
              <div className="inline-flex p-5 bg-red-500/10 rounded-full border border-red-500/20 mb-5">
                <ShieldAlert className="text-red-500 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black uppercase italic text-white">Verification Failed</h3>
              <p className="text-[10px] text-red-200/60 font-bold mt-3 uppercase tracking-[0.2em] leading-relaxed">
                {errorMessage}
              </p>
            </div>
            <button
              onClick={handleCloseError}
              className="w-full py-4 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-white rounded-2xl font-black uppercase text-[10px] transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              <RefreshCcw className="w-4 h-4" /> Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}