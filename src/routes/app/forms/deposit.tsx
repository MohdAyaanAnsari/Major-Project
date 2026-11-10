import { createFileRoute } from "@tanstack/react-router";
import { useState, useLayoutEffect, useEffect } from "react";
import {
  UploadCloud,
  CheckCircle2,
  ArrowLeft,
  Info,
  Copy,
  Check,
  Wallet2,
  AlertCircle,
} from "lucide-react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { depositWallet } from "@/api/transaction";
import { getAdminUpi } from "@/api/adminupi";

export const Route = createFileRoute("/app/forms/deposit")({
  component: ManualDepositGlass,
});

function ManualDepositGlass() {
  const canRender = useAuthGuard();
  const [file, setFile] = useState<File | null>(null);
  const [copied, setCopied] = useState(false);
  const [depositAmount, setDepositAmount] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [adminupi, setAdminupi] = useState("");

  useLayoutEffect(() => {
    document.title = "Deposit | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);


  useEffect(() => {
    const fetchGoldPrice = async () => {
      try {
        const data = await getAdminUpi();
        setAdminupi(data.upi_id); // backend should return { price: 6150 }
        // console.log(data);
      } catch (error) {
        console.error("Failed to fetch admin upi address");
      }
    };

    fetchGoldPrice();
    const interval = setInterval(fetchGoldPrice, 1000); // refresh every 30s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleWheel = (_e: WheelEvent) => {
      // Prevent scroll from changing value only if the input is focused
      if (document.activeElement?.getAttribute("type") === "number") {
        (document.activeElement as HTMLInputElement).blur();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(adminupi);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const closeModal = () => {
    setShowModal(false);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleDeposit = async () => {
    if (!depositAmount || !file) {
      setErrorMessage("Please enter amount and upload screenshot");
      setShowModal(true); // Show modal for validation error
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    const res = await depositWallet(Number(depositAmount), file);

    setLoading(false);

    if (res.success) {
      setSuccessMessage(res.message || "Deposit submitted successfully!");
      setShowModal(true);
      setDepositAmount("");
      setFile(null);
    } else {
      setErrorMessage(res.message || "Something went wrong. Please try again.");
      setShowModal(true); // Show modal for API error
    }
  };

  if (!canRender) return null;

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-24 md:pb-0 relative overflow-hidden">
      {/* ... (Keep your existing styles and background orbs) ... */}
      <style>{`
        input::-webkit-outer-spin-button,
        input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }
        input[type=number] {
          -moz-appearance: textfield;
        }
      `}</style>

      {/* HEADER */}
      <div className="flex items-center px-2 md:px-6 py-3 backdrop-blur-xl sticky top-0 z-50 border-b border-white/10">
        <div className="w-full mx-auto flex items-center">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-300" />
          </div>
          <div className="ml-4">
            <h1 className="text-xl font-black tracking-tight leading-none italic">
              Manual Deposit
            </h1>
            <span className="text-[10px] text-[#C084FC] font-bold tracking-widest mt-1">
              Proof of Transfer Required
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 mt-8 lg:mt-12">
        <div className="grid pb-8 grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: QR CARD */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-8 text-center relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C084FC] mb-6">
                  Step 1: Scan & Pay
                </p>
                <div className="bg-white p-4 rounded-4xl inline-block shadow-[0_0_50px_rgba(168, 85, 247,0.35)] mb-8">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${adminupi}`}
                    className="w-48 h-48 lg:w-56 lg:h-56"
                    alt="QR"
                  />
                </div>
                <div className="space-y-3">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center justify-between group">
                    <div className="text-left">
                      <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">
                        Merchant UPI ID
                      </p>
                      <p className="text-sm font-black text-white">{adminupi}</p>
                    </div>
                    <button
                      onClick={handleCopy}
                      className="p-2 bg-[#A855F7]/20 rounded-xl hover:bg-[#A855F7]/40 cursor-pointer transition-all"
                    >
                      {copied ? (
                        <Check className="w-5 h-5 text-green-400" />
                      ) : (
                        <Copy className="w-5 h-5 text-[#C084FC]" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#A855F7]/10 backdrop-blur-md border border-indigo-500/20 rounded-4xl p-6 flex gap-4">
              <div className="w-10 h-10 shrink-0 bg-[#A855F7]/20 rounded-xl flex items-center justify-center">
                <Info className="w-5 h-5 text-[#C084FC]" />
              </div>
              <p className="text-xs text-indigo-200/70 leading-relaxed">
                Verification takes{" "}
                <span className="text-white font-bold">2-4 hours</span>. Please
                do not submit the same UTR twice.
              </p>
            </div>
          </div>

          {/* RIGHT: FORM */}
          <div className="lg:col-span-7">
            <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[3.5rem] p-8 md:p-12 shadow-2xl relative">
              <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-8 flex items-center gap-3">
                <Wallet2 className="text-[#C084FC]" /> Deposit Form
              </h2>
              <div className="space-y-8">
                <div className="space-y-2 group">
                  <label className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">
                    Deposit Amount (₹)
                  </label>
                  <div className="flex items-center border-b-4 border-white/10 focus-within:border-[#A855F7] transition-all pb-2">
                    <span className="text-3xl font-black text-gray-600 mr-4 italic">
                      ₹
                    </span>
                    <input
                      type="number"
                      min="0"
                      onKeyDown={(e) => ["e", "E", "+", "-"].includes(e.key) && e.preventDefault()}
                      placeholder="0.00"
                      value={depositAmount}
                      onWheel={(e) => (e.target as HTMLInputElement).blur()}
                      onChange={(e) =>
                        setDepositAmount(
                          e.target.value === "" ? "" : Number(e.target.value),
                        )
                      }
                      className="w-full bg-transparent text-4xl font-black outline-none placeholder-gray-400 italic"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-500 tracking-[0.2em] ml-2">
                    Payment Receipt
                  </label>
                  <div className="relative group">
                    <input
                      type="file"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    />
                    <div
                      className={`border-2 border-dashed ${file ? "border-[#A855F7]/50 bg-[#A855F7]/5" : "border-white/10 bg-white/2"} rounded-4xl p-10 flex flex-col items-center justify-center transition-all group-hover:bg-white/5`}
                    >
                      {file ? (
                        <>
                          <CheckCircle2 className="w-10 h-10 text-[#C084FC] mb-2" />
                          <p className="text-xs font-black text-[#C084FC] uppercase tracking-tighter">
                            {file.name}
                          </p>
                        </>
                      ) : (
                        <>
                          <div className="p-4 bg-[#A855F7]/10 rounded-2xl mb-3 group-hover:scale-110 transition-transform">
                            <UploadCloud className="w-8 h-8 text-[#C084FC]" />
                          </div>
                          <p className="text-sm font-black text-gray-400 uppercase italic">
                            Drop screenshot here
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleDeposit}
                  disabled={loading}
                  className="w-full cursor-pointer py-6 bg-linear-to-r from-[#A855F7] to-[#6D4FB0] rounded-4xl text-lg font-black flex items-center justify-center gap-4 italic uppercase shadow-xl shadow-[#A855F7]/40 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50"
                >
                  {loading ? "Submitting..." : "Confirm Deposit"}{" "}
                  <CheckCircle2 className="hidden md:block w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* UNIFIED MODAL (SUCCESS OR ERROR) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex p-5 items-center justify-center backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 max-w-md w-full text-center relative shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Glow effect changes color based on error or success */}
            <div
              className={`absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 ${errorMessage ? "bg-red-500/20" : "bg-[#A855F7]/20"} blur-[60px] -z-10`}
            />

            <div className="relative z-10">
              <div
                className={`w-16 h-16 ${errorMessage ? "bg-red-500/10 border-red-500/20" : "bg-[#A855F7]/10 border-[#A855F7]/20"} rounded-2xl flex items-center justify-center mx-auto mb-6 border`}
              >
                {errorMessage ? (
                  <AlertCircle className="w-8 h-8 text-red-400" />
                ) : (
                  <CheckCircle2 className="w-8 h-8 text-[#C084FC]" />
                )}
              </div>

              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-3">
                {errorMessage ? (
                  <>
                    System <span className="text-red-500">Error</span>
                  </>
                ) : (
                  <>
                    Engine <span className="text-[#C084FC]">Armed</span>
                  </>
                )}
              </h2>

              <p className="text-gray-300 font-medium mb-4 leading-relaxed">
                {errorMessage || successMessage}
              </p>

              {!errorMessage && (
                <div className="bg-[#A855F7]/10 rounded-2xl p-4 border border-white/5 mb-4">
                  <p className="text-xs text-gray-300 leading-relaxed uppercase tracking-widest font-bold">
                    Processing Window:{" "}
                    <span className="text-white block mt-1 text-sm italic">
                      2-4 Working Hours
                    </span>
                  </p>
                </div>
              )}

              <button
                onClick={closeModal}
                className={`w-full cursor-pointer rounded-2xl font-black uppercase italic tracking-widest transition-all shadow-lg active:scale-95 ${errorMessage
                  ? "bg-red-500 hover:bg-red-400 text-white shadow-red-500/20"
                  : "bg-gradient-to-r from-[#A855F7] to-[#3B82F6] hover:bg-[#8740CF] text-[#0a001a] shadow-[#A855F7]/20"
                  }`}
              >
                {errorMessage ? "Try Again" : "Understood"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
