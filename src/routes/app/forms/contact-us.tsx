import { useAuthGuard } from "@/hooks/useAuthGuard";
import { createFileRoute } from "@tanstack/react-router";
import { Hand, Send, Headset, Info, ArrowLeft, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { createSupportTicket } from "@/api/support-ticket";

export const Route = createFileRoute("/app/forms/contact-us")({
  component: ContactUs,
});

const issues = [
  { img: "/form_upi.png", title: "UPI ID" },
  { img: "/form_wallet.png", title: "Wallet" },
  { img: "/form_refund.png", title: "Refund" },
  { img: "/form_account.png", title: "Account" },
  { img: "/form_identity.png", title: "Identity" },
  { img: "/form_others.png", title: "Other" },
];

function ContactUs() {
  const canRender = useAuthGuard();
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [popup, setPopup] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const categoryMap: Record<string, any> = {
    "UPI ID": "UPI",
    Wallet: "WALLET",
    Refund: "REFUND",
    Account: "ACCOUNT",
    Identity: "IDENTITY",
    Other: "OTHER",
  };

  useLayoutEffect(() => {
  document.title = "Contact Us | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);


  if (!canRender) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedIssue || !message.trim()) return;

    try {
      setLoading(true);
      await createSupportTicket({
        category: categoryMap[selectedIssue],
        message: message,
      });
      setMessage("");
      setSelectedIssue(null);
      setPopup({
        type: "success",
        message: "Your support ticket has been logged. Our team will review it shortly.",
      });
    } catch (err) {
      setPopup({
        type: "error",
        message: "We encountered a transmission error. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white relative overflow-hidden font-sans">
      
      {/* --- GLASSMORPHISM POPUP --- */}
      {popup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4  backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-[#3A2A5E]/90 border border-white/10 rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl backdrop-blur-2xl">
            {popup.type === "success" ? (
              <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4" />
            ) : (
              <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            )}
            <h3 className="text-xl font-black italic uppercase mb-2 tracking-tight">
              {popup.type === "success" ? "Received" : "System Error"}
            </h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed font-medium">
              {popup.message}
            </p>
            <button
              onClick={() => setPopup(null)}
              className="w-full py-4 bg-gradient-to-r from-[#A855F7] to-[#471B74] rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-lg hover:brightness-110 active:scale-95 transition-all"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}

      {/* --- PERSISTENT HEADER (max-w-7xl) --- */}
      <header className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="w-full mx-auto flex items-center">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div className="ml-4 text-left">
            <h1 className="text-md md:text-lg font-black tracking-tight leading-none italic">Support Center</h1>
            <p className="text-[9px] text-[#C084FC] font-bold tracking-[0.2em] mt-1">Help & Documentation</p>
          </div>
          <Info className="ml-auto w-5 h-5 text-gray-500 hidden md:block" />
        </div>
      </header>

      {/* --- MAIN CONTENT (max-w-7xl) --- */}
      <main className="max-w-6xl mx-auto py-10 px-4 md:px-6 relative z-10">
        <form
          className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[3rem] p-8 md:p-12 backdrop-blur-sm relative overflow-hidden"
          onSubmit={handleSubmit}
        >
          {/* Top Border Glow Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#A855F7]/30 to-transparent" />

          {/* --- INTRO SECTION --- */}
          <div className="flex justify-between items-start mb-12">
            <div>
              <div className="flex items-center gap-3 text-3xl md:text-4xl font-black italic uppercase tracking-tighter">
                <span>Hi there!</span>
                <Hand className="text-yellow-400 h-8 w-8 animate-bounce" />
              </div>
              <p className="text-[11px] font-black text-[#C084FC] uppercase tracking-[0.2em] mt-3">
                How can our team help you today?
              </p>
            </div>
            <div className="bg-white/5 p-4 md:p-5 rounded-3xl border border-white/10 shadow-xl">
              <Headset className="h-6 w-6 md:h-8 md:w-8 text-[#C084FC]" />
            </div>
          </div>

          {/* --- ISSUE GRID --- */}
          <div className="mb-12">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2 mb-5 block">
              Select Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
              {issues.map((issue, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSelectedIssue(issue.title)}
                  className={`group flex flex-col items-center justify-center p-6 md:p-16 rounded-[2rem] border transition-all cursor-pointer duration-500 relative overflow-hidden ${
                    selectedIssue === issue.title
                      ? "bg-[#4B3774]/20 border-[#A855F7]/50 shadow-[0_0_30px_rgba(168,85,247,0.15)] scale-[1.02]"
                      : "bg-[#4B3774]/40 border-white/5 hover:border-white/20 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="mb-4">
                    <img
                      src={issue.img}
                      className="h-10 w-10 md:h-12 md:w-12 object-contain transition-transform duration-500 group-hover:scale-110"
                      alt=""
                    />
                  </div>
                  <span
                    className={`text-[10px] md:text-[11px] font-black uppercase tracking-widest ${
                      selectedIssue === issue.title
                        ? "text-white"
                        : "text-gray-400"
                    }`}
                  >
                    {issue.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* --- TEXT AREA --- */}
          <section className="mb-10">
            <label
              htmlFor="message"
              className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] ml-2 mb-4 block"
            >
              Message Details
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your issue in detail..."
              className="w-full p-6 md:p-8 rounded-[2rem] bg-[#4B3774]/40 text-white border border-white/10 outline-none focus:border-[#A855F7]/50 transition-all placeholder:text-white font-medium"
            ></textarea>
          </section>

          {/* --- FOOTER ACTION --- */}
          <div className="space-y-6">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] cursor-pointer text-white h-16 md:h-20 rounded-3xl md:rounded-4xl font-black uppercase tracking-[0.25em] text-xs shadow-2xl hover:brightness-110 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={loading || !selectedIssue || !message.trim()}
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
              {loading ? "Transmitting..." : "Submit Ticket"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}