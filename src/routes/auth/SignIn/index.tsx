import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useLayoutEffect, useState } from "react";
// Added Eye and EyeOff to the lucide-react imports
import { LockKeyhole, Mail, ShieldCheck, ArrowRight, XCircle, Eye, EyeOff } from "lucide-react";
import { loginUser } from "@/api/authentication";

export const Route = createFileRoute("/auth/SignIn/")({
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // New state for visibility
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState<{
    type: "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await loginUser(email, password);
      if (data.token) localStorage.setItem("token", data.token);
      navigate({ to: "/app" });
    } catch (err: any) {
      setPopup({
        type: "error",
        message: err.response?.data?.message || "Invalid email or password",
      });
    } finally {
      setLoading(false);
    }
  };

  useLayoutEffect(() => {
    document.title = "Login | TooBux | Save Right, Shine Bright";
    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#3A2A5E] text-white font-sans flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">
      <div className="w-full max-w-xl lg:max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white/2 backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)]">
        
        {/* LEFT SIDE: IMAGE */}
        <div className="hidden lg:flex relative bg-[#2A1F47] items-center justify-center p-12 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#A855F7]/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#4B3774]/30 rounded-full blur-[80px]" />
          <div className="relative z-10 text-center">
            <img src="/TOOBUX.png" alt="Security" className="w-full max-w-md rounded-4xl rotate-3 hover:rotate-0 transition-transform duration-700" />
            <div className="mt-12 space-y-4">
              <h1 className="text-4xl font-black uppercase italic tracking-tighter">
                Welcome <span className="text-[#C084FC]">Back</span>
              </h1>
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
                Securely manage your assets <br /> with TooBux professional tools.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white/1">
          <form onSubmit={handleLogin} className="w-full max-w-md relative">
            <div className="text-center mb-10">
              <div className="inline-flex p-3 bg-[#A855F7]/10 rounded-2xl border border-[#A855F7]/20 mb-4">
                <ShieldCheck className="text-[#C084FC] w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black tracking-tighter uppercase italic">User Login</h2>
              <p className="text-[10px] text-[#C084FC] font-bold uppercase tracking-[0.2em] mt-2">Access your gold reserves</p>
            </div>

            <div className="space-y-5">
              <div className="group">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#C084FC] transition-colors" />
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="name@example.com" className="authInput" />
                </div>
              </div>

              <div className="group">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Secret Password</label>
                <div className="relative">
                  <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#C084FC] transition-colors" />
                  
                  {/* Updated Input with Dynamic Type */}
                  <input 
                    type={showPassword ? "text" : "password"} 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    required 
                    placeholder="••••••••" 
                    className="authInput pr-12" // Added padding-right to prevent text overlap
                  />

                  {/* Toggle Button */}
                  <button
                    type="button" // Important: prevents form submission
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C084FC] transition-colors cursor-pointer outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-10 py-5 bg-linear-to-r from-[#A855F7] to-[#4B3774] text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-[#A855F7]/20 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-3 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Authorizing..." : "Sign In"}
              {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>

            <div className="mt-8 text-center space-y-3">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-tighter">
                New to TooBux? <Link to="/auth/SignUp" className="text-[#C084FC] font-black hover:text-[#6D4FB0] transition-colors">Create Account</Link>
              </p>
              <Link to="/auth/SignIn/fogotPassword" className="block text-[#B4A9CC] text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">Forgot Password?</Link>
            </div>
          </form>
        </div>
      </div>

      {/* Popup Notification */}
      {popup.type === "error" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#1F1B0F]/80 border border-red-500/20 backdrop-blur-2xl rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95 duration-300">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 blur-[50px] -z-10 bg-red-500/20" />
            <div className="mb-8">
              <div className="inline-flex p-5 rounded-full border bg-red-500/10 border-red-500/20 mb-5">
                <XCircle className="text-red-500 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight text-white">Login Error</h3>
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

      <style>{`
        .authInput { width: 100%; background: rgba(255, 255, 255, 0.05); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 1.25rem; padding: 1rem 1rem 1rem 3.2rem; font-size: 0.8rem; font-weight: 700; outline: none; transition: all 0.3s ease; color: white; }
        .authInput:focus { border-color: rgba(168, 85, 247, 0.5); background: rgba(255, 255, 255, 0.08); box-shadow: 0 0 0 4px rgba(168, 85, 247, 0.1); }
        .authInput::placeholder { color: rgba(156, 163, 175, 0.4); }
      `}</style>
    </div>
  );
}