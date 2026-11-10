import { createFileRoute, Link, useNavigate } from "@tanstack/react-router"
import { useLayoutEffect, useState } from "react"
import { sendForgotPasswordOtp } from "@/api/authentication";
import { Mail, ShieldCheck, ArrowRight, XCircle } from "lucide-react"
// import { sendForgotPasswordOtp } from "@/api/authentication"

export const Route = createFileRoute("/auth/SignIn/fogotPassword")({
  component: ForgotPasswordPage,
})

function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [popup, setPopup] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await sendForgotPasswordOtp(email);

      setPopup({
        type: "success",
        message: "A verification code has been sent to you email.",
      });

      setTimeout(() => {
        navigate({
          to: "/auth/SignIn/VerifyOTP",
          search: { email },
        });
      }, 2000);
    } catch (err: any) {
      setPopup({
        type: "error",
        message:
          err.response?.data?.message ||
          "Recovery failed. Please verify your email.",
      });
    } finally {
      setLoading(false);
    }
  };

  useLayoutEffect(() => {
    document.title = "Forget Password | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);


  return (
    <div className="min-h-screen bg-[#3A2A5E] text-white font-sans flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">

      {/* --- MAIN ADAPTIVE CONTAINER --- */}
      <div className="w-full max-w-xl lg:max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)]">

        {/* LEFT SIDE: BRANDING PANEL */}
        <div className="hidden lg:flex relative bg-[#2A1F47] items-center justify-center p-12 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#A855F7]/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#4B3774]/30 rounded-full blur-[80px]" />

          <div className="relative z-10 text-center">
            <img
              src="/monthly.png" // Replace with your specific asset if available
              alt="Security Recovery"
              className="w-full max-w-md rounded-[2rem] rotate-2 hover:rotate-0 transition-transform duration-700"
            />
            <div className="mt-12 space-y-4">
              <h1 className="text-4xl font-black uppercase italic tracking-tighter">
                Recover <span className="text-[#C084FC]">Access</span>
              </h1>
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
                Secure recovery protocols initialized. <br /> Follow the instructions sent to you.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: FORGOT PASSWORD FORM */}
        <div className="flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white/[0.01]">
          <div className="w-full max-w-md relative">

            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex p-3 bg-[#A855F7]/10 rounded-2xl border border-[#A855F7]/20 mb-4">
                <ShieldCheck className="text-[#C084FC] w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black tracking-tighter uppercase italic">
                Forgot Password
              </h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2">
                Enter your email to receive recovery code
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Email Input */}
              <div className="group">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#C084FC] transition-colors" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="authorized@access.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold placeholder-gray-600 outline-none focus:bg-white/[0.08] focus:border-[#A855F7]/50 focus:ring-4 focus:ring-[#A855F7]/10 transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-gradient-to-r from-[#A855F7] to-[#4B3774] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#A855F7]/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? "Initializing..." : "Send Recovery Code"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Back to login */}
            <div className="mt-10 text-center">
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">
                Remembered Password?{" "}
                <Link
                  to="/auth/SignIn"
                  className="text-[#C084FC] hover:text-[#6D4FB0] transition-colors ml-1"
                >
                  Return to Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- INTEGRATED MODAL POPUPS --- */}
      {/* {popup.type && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className={`
            backdrop-blur-2xl border rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95
            ${popup.type === "success" ? "bg-white/5 border-white/20" : "bg-[#1F1B0F]/80 border-red-500/20"}
          `}>
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 blur-[50px] -z-10 
              ${popup.type === "success" ? "bg-[#A855F7]/30" : "bg-red-500/20"}`}
            />

            <div className="mb-8">
              <div className={`inline-flex p-5 rounded-full border mb-5 
                ${popup.type === "success" ? "bg-[#A855F7]/20 border-white/10" : "bg-red-500/10 border-red-500/20"}`}>
                {popup.type === "success" ? (
                  <CheckCircle2 className="text-white w-10 h-10" />
                ) : (
                  <XCircle className="text-red-500 w-10 h-10" />
                )}
              </div>

              <h3 className="text-2xl font-black uppercase italic tracking-tight text-white">
                {popup.type === "success" ? "Success" : "Recovery Error"}
              </h3>

              <p className={`text-[10px] font-bold mt-3 uppercase tracking-[0.2em] leading-relaxed 
                ${popup.type === "success" ? "text-gray-400" : "text-red-200/60"}`}>
                {popup.message}
              </p>
            </div>

            <button
              onClick={() => setPopup({ type: null, message: "" })}
              className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95
                ${popup.type === "success" ? "bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white" : "bg-red-500/20 text-white border border-red-500/50"}`}
            >
              {popup.type === "success" ? "Proceeding..." : "Try Again"}
            </button>
          </div>
        </div>
      )} */}
      {popup.type === "error" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="backdrop-blur-2xl border rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95 bg-[#1F1B0F]/80 border-red-500/20">

            {/* Red Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 blur-[50px] -z-10 bg-red-500/20" />

            <div className="mb-8">
              {/* Error Icon Circle */}
              <div className="inline-flex p-5 rounded-full border mb-5 bg-red-500/10 border-red-500/20">
                <XCircle className="text-red-500 w-10 h-10" />
              </div>

              <h3 className="text-2xl font-black uppercase italic tracking-tight text-white">
                Recovery Error
              </h3>

              <p className="text-[10px] font-bold mt-3 uppercase tracking-[0.2em] leading-relaxed text-red-200/60">
                {popup.message}
              </p>
            </div>

            <button
              onClick={() => setPopup({ type: null, message: "" })}
              className="w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 bg-red-500/20 text-white border border-red-500/50 hover:bg-red-500/30"
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}