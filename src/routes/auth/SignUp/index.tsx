import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { registerUser } from "@/api/authentication";
import { useState, useEffect, useLayoutEffect } from "react";
import {
  LockKeyhole,
  Mail,
  User,
  Phone,
  Ticket,
  ShieldCheck,
  ArrowRight,
  XCircle,
  Eye,
  EyeOff,
} from "lucide-react";

type SignUpSearch = {
  ref?: string;
};

export const Route = createFileRoute("/auth/SignUp/")({
  validateSearch: (search: Record<string, unknown>): SignUpSearch => {
    return {
      ref: (search.ref as string) || undefined,
    };
  },
  component: SignUpPage,
});

function SignUpPage() {
  const navigate = useNavigate();
  const { ref } = Route.useSearch();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    referral: "",
    password: "",
    confirmPassword: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [popup, setPopup] = useState<{ type: "error" | null; message: string }>({
    type: null,
    message: "",
  });
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (ref) {
      setFormData((prev) => ({ ...prev, referral: ref }));
    }
  }, [ref]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    if (errors.includes(e.target.id)) {
      setErrors(errors.filter((id) => id !== e.target.id));
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const requiredFields = ["username", "email", "phone", "password", "confirmPassword"];
    const emptyFields = requiredFields.filter((field) => !formData[field as keyof typeof formData]);

    // 1. Check for empty fields
    if (emptyFields.length > 0) {
      setErrors(emptyFields);
      setPopup({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    // 2. Exact 10-digit Phone Validation
    if (formData.phone.length !== 10) {
      setErrors(["phone"]);
      setPopup({ type: "error", message: "Phone number must be exactly 10 digits." });
      return;
    }

    // 3. Strong Password Validation
    // Requires: Min 8 chars, 1 Number, 1 Special Character
    const strongPasswordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
    if (!strongPasswordRegex.test(formData.password)) {
      setErrors(["password"]);
      setPopup({ 
        type: "error", 
        message: "Password must be at least 8 characters long and include a number and a special character." 
      });
      return;
    }

    // 4. Password Match Validation
    if (formData.password !== formData.confirmPassword) {
      setErrors(["password", "confirmPassword"]);
      setPopup({ type: "error", message: "Passwords do not match." });
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await registerUser({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        referral_code: formData.referral || undefined,
      });

      navigate({
        to: "/auth/SignUp/VerifyOTP",
        search: {
          signupId: res.data.signupId || Date.now().toString(),
          email: formData.email,
        },
      });
    } catch (err: any) {
      setPopup({
        type: "error",
        message: err.response?.data?.message || "Registration failed. Please check your connection.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getInputClass = (id: string) => {
    const isError = errors.includes(id);
    return `signUpInput ${
      isError
        ? "border-red-500 bg-red-500/5 focus:border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
        : "border-white/10 focus:border-[#A855F7]/50 focus:ring-4 focus:ring-[#A855F7]/10"
    }`;
  };

  useLayoutEffect(() => {
    document.title = "SignUp | TooBux | Save Right, Shine Bright";
    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#3A2A5E] text-white font-sans flex items-center justify-center p-4 lg:p-8 relative overflow-hidden">
      {/* ERROR POPUP */}
      {popup.type === "error" && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="backdrop-blur-2xl border border-red-500/20 rounded-[3rem] p-10 max-w-sm w-full relative shadow-2xl text-center animate-in zoom-in-95 bg-[#1F1B0F]/80">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 blur-[50px] -z-10 bg-red-500/20" />
            <div className="mb-8">
              <div className="inline-flex p-5 rounded-full border bg-red-500/10 border-red-500/20 mb-5">
                <XCircle className="text-red-500 w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black uppercase italic tracking-tight text-white">Validation Error</h3>
              <p className="text-[10px] font-bold mt-3 uppercase tracking-[0.2em] leading-relaxed text-red-200/60">
                {popup.message}
              </p>
            </div>
            <button
              onClick={() => setPopup({ type: null, message: "" })}
              className="w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 bg-red-500/20 text-white border border-red-500/50"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <div className="w-full max-w-xl lg:max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white/[0.02] backdrop-blur-3xl border border-white/10 rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)]">
        {/* LEFT SIDE: IMAGE */}
        <div className="hidden lg:flex relative bg-[#2A1F47] items-center justify-center p-12 overflow-hidden">
          <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-[#A855F7]/20 rounded-full blur-[80px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-[#4B3774]/30 rounded-full blur-[80px]" />
          <div className="relative z-10 text-center">
            <img src="/TOOBUX.png" alt="Security" className="w-full max-w-md rounded-[2rem] rotate-3 hover:rotate-0 transition-transform duration-700" />
            <div className="mt-12 space-y-4">
              <h1 className="text-4xl font-black uppercase italic tracking-tighter">
                Secure your <span className="text-[#C084FC]">future</span>
              </h1>
              <p className="text-gray-400 text-sm font-medium tracking-widest uppercase">
                Experience the next generation of <br /> digital asset management.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: FORM */}
        <div className="flex items-center justify-center p-6 md:p-12 lg:p-16 bg-white/[0.01]">
          <form onSubmit={handleSignUp} className="w-full max-w-md relative">
            <div className="text-center mb-10">
              <div className="inline-flex p-3 bg-[#A855F7]/10 rounded-2xl border border-[#A855F7]/20 mb-4">
                <ShieldCheck className="text-[#C084FC] w-6 h-6" />
              </div>
              <h2 className="text-3xl font-black tracking-tighter uppercase italic">Create Account</h2>
              <p className="text-[10px] text-[#C084FC] font-bold uppercase tracking-[0.2em] mt-2">Join the TooBux</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="group md:col-span-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Username</label>
                <div className="relative">
                  <User className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${errors.includes("username") ? "text-red-400" : "text-gray-400 group-focus-within:text-[#C084FC]"}`} />
                  <input id="username" type="text" placeholder="johndoe" value={formData.username} onChange={handleChange} className={getInputClass("username")} />
                </div>
              </div>

              <div className="group md:col-span-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Referral</label>
                <div className="relative">
                  <Ticket className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-yellow-500 transition-colors" />
                  <input id="referral" type="text" placeholder="GOLD2026" value={formData.referral} onChange={handleChange} className="signUpInput border-yellow-500/10 focus:border-yellow-500/40 focus:ring-yellow-500/5" />
                </div>
              </div>

              <div className="group md:col-span-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Email Address</label>
                <div className="relative">
                  <Mail className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${errors.includes("email") ? "text-red-400" : "text-gray-400 group-focus-within:text-[#C084FC]"}`} />
                  <input id="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} className={getInputClass("email")} />
                </div>
              </div>

              <div className="group md:col-span-2">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Phone Number</label>
                <div className="relative">
                  <Phone className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${errors.includes("phone") ? "text-red-400" : "text-gray-400 group-focus-within:text-[#C084FC]"}`} />
                  <input
                    id="phone"
                    type="tel"
                    placeholder="00000 00000"
                    value={formData.phone}
                    maxLength={10}
                    inputMode="numeric"
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      if (value.length <= 10) {
                        setFormData({ ...formData, phone: value });
                        if (errors.includes("phone")) setErrors(errors.filter((id) => id !== "phone"));
                      }
                    }}
                    className={getInputClass("phone")}
                  />
                </div>
              </div>

              <div className="group md:col-span-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Password</label>
                <div className="relative">
                  <LockKeyhole className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${errors.includes("password") ? "text-red-400" : "text-gray-400 group-focus-within:text-[#C084FC]"}`} />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    className={`${getInputClass("password")} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C084FC] transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="group md:col-span-1">
                <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Confirm</label>
                <div className="relative">
                  <LockKeyhole className={`absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${errors.includes("confirmPassword") ? "text-red-400" : "text-gray-400 group-focus-within:text-[#C084FC]"}`} />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`${getInputClass("confirmPassword")} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C084FC] transition-colors cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full mt-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-xl transition-all flex items-center justify-center gap-3 group 
      ${isSubmitting
                  ? "bg-gray-600/50 cursor-not-allowed text-gray-400 border border-white/5 shadow-none"
                  : "bg-gradient-to-r from-[#A855F7] to-[#4B3774] text-white hover:scale-[1.01] active:scale-95 cursor-pointer shadow-[#A855F7]/20"
                }`}
            >
              {isSubmitting ? "Processing..." : <>Create Account <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
            </button>

            <div className="mt-8 text-center">
              <p className="text-xs text-gray-500 font-medium uppercase tracking-tighter">
                Already have an account?{" "}
                <Link to="/auth/SignIn" className="text-[#C084FC] font-black hover:text-[#6D4FB0]">Login</Link>
              </p>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        .signUpInput {
          width: 100%;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 1.25rem;
          padding: 1rem 1rem 1rem 3.2rem;
          font-size: 0.8rem;
          font-weight: 700;
          outline: none;
          transition: all 0.3s ease;
          color: white;
          border-width: 1px;
        }
        .signUpInput::placeholder { color: rgba(156, 163, 175, 0.4); }
      `}</style>
    </div>
  );
}