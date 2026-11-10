import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useLayoutEffect, useState } from "react";
import { Lock, ShieldCheck, ArrowRight, XCircle, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { resetPasswordApi } from "@/api/authentication";

type ResetPasswordSearchParams = {
  email: string;
  token: string;
};

export const Route = createFileRoute("/auth/SignIn/ResetPassword")({
  validateSearch: (search: Record<string, unknown>): ResetPasswordSearchParams => {
    return {
      email: (search.email as string) || "",
      token: (search.token as string) || "",
    };
  },
  beforeLoad: ({ search, navigate }) => {
    if (!search.email || !search.token) {
      throw navigate({
        to: "/auth/SignIn",
        replace: true,
      });
    }
  },
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { email, token } = Route.useSearch();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [passwordError, setPasswordError] = useState(false); // New state for UI highlighting
  const [popup, setPopup] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(false);

    // 1. Strict Password Validation Logic
    // Requirements: Min 8 chars, 1 Number, 1 Special Char
    const strongPasswordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
    
    if (!strongPasswordRegex.test(password)) {
      setPasswordError(true);
      setPopup({
        type: "error",
        message: "Password must be at least 8 characters and include a number and special character.",
      });
      return;
    }

    // 2. Match Validation
    if (password !== confirmPassword) {
      setPopup({
        type: "error",
        message: "Passwords do not match. Please re-verify.",
      });
      return;
    }

    try {
      setLoading(true);

      await resetPasswordApi({
        newPassword: password,
        resetToken: token,
      });

      setPopup({
        type: "success",
        message: "Credentials updated successfully. Access restored.",
      });

      setTimeout(() => {
        navigate({ to: "/auth/SignIn", replace: true });
      }, 2000);

    } catch (err: any) {
      setPopup({
        type: "error",
        message: err.response?.data?.message || "Protocol error. Unable to reset password.",
      });
    } finally {
      setLoading(false);
    }
  };

  useLayoutEffect(() => {
    document.title = "Reset Password | TooBux | Save Right, Shine Bright";
    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#3A2A5E] text-white font-sans flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">
      <div className="w-full max-w-xl lg:max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white/2 backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)]">
        
        {/* LEFT SIDE: BRANDING PANEL */}
        <div className="hidden lg:flex relative bg-[#2A1F47] items-center justify-center p-12 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#A855F7]/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#4B3774]/30 rounded-full blur-[80px]" />

          <div className="relative z-10 text-center">
            <img src="/weekly.png" alt="Security Reset" className="w-full max-w-md rounded-4xl rotate-1 hover:rotate-0 transition-transform duration-700" />
            <div className="mt-12 space-y-4">
              <h1 className="text-4xl font-black uppercase italic tracking-tighter">
                Update <span className="text-[#C084FC]">Security</span>
              </h1>
              <div className="space-y-2">
                <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
                  Resetting access for: <br />
                  <span className="text-white lowercase italic text-xs">{email}</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: RESET FORM */}
        <div className="flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white/1">
          <div className="w-full max-w-md relative">
            <div className="text-center mb-10">
              <div className="inline-flex p-3 bg-[#A855F7]/10 rounded-2xl border border-[#A855F7]/20 mb-4">
                <ShieldCheck className="text-[#C084FC] w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black tracking-tighter uppercase italic">New Password</h2>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mt-2">
                Define your new secure Pass code
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="group">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">
                  New Password
                </label>
                <div className="relative">
                  <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${passwordError ? 'text-red-500' : 'text-gray-400 group-focus-within:text-[#C084FC]'}`} />
                  <input
                    type={showPass ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if(passwordError) setPasswordError(false);
                    }}
                    required
                    placeholder="••••••••"
                    className={`w-full bg-white/5 border rounded-2xl py-5 pl-14 pr-14 text-sm font-bold placeholder-gray-600 outline-none transition-all text-white ${passwordError ? 'border-red-500 bg-red-500/5' : 'border-white/10 focus:bg-white/8 focus:border-[#A855F7]/50 focus:ring-4 focus:ring-[#A855F7]/10'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="group">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#C084FC] transition-colors" />
                  <input
                    type={showPass ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-14 pr-6 text-sm font-bold placeholder-gray-600 outline-none focus:bg-white/8 focus:border-[#A855F7]/50 focus:ring-4 focus:ring-[#A855F7]/10 transition-all text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-5 bg-gradient-to-r from-[#A855F7] to-[#4B3774] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#A855F7]/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? "Updating Password..." : "Update Password"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* MODAL POPUPS */}
      {popup.type && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className={`backdrop-blur-2xl border rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95 ${popup.type === "success" ? "bg-white/5 border-white/20" : "bg-[#1F1B0F]/80 border-red-500/20"}`}>
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 blur-[50px] -z-10 ${popup.type === "success" ? "bg-[#A855F7]/30" : "bg-red-500/20"}`} />
            <div className="mb-8">
              <div className={`inline-flex p-5 rounded-full border mb-5 ${popup.type === "success" ? "bg-[#A855F7]/20 border-white/10" : "bg-red-500/10 border-red-500/20"}`}>
                {popup.type === "success" ? <CheckCircle2 className="text-white w-10 h-10" /> : <XCircle className="text-red-500 w-10 h-10" />}
              </div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight text-white">{popup.type === "success" ? "Updated" : "Security Error"}</h3>
              <p className={`text-[10px] font-bold mt-3 uppercase tracking-[0.2em] leading-relaxed ${popup.type === "success" ? "text-gray-400" : "text-red-200/60"}`}>
                {popup.message}
              </p>
            </div>
            <button
              onClick={() => popup.type === "error" && setPopup({ type: null, message: "" })}
              className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 ${popup.type === "success" ? "bg-gradient-to-r from-[#A855F7] to-[#3B82F6] text-white" : "bg-red-500/20 text-white border border-red-500/50"}`}
            >
              {popup.type === "success" ? "Processing..." : "Try Again"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}