import { useState, useEffect, useLayoutEffect } from "react";
import { ArrowLeft, CheckCircle2, XCircle, Sparkles, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BankDetailForm, UpiDetailForm } from "./-components/PaymentForm";
import { PayoutDetails, payoutService } from "@/api/bank-details";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/forms/payment-details/")({
  component: PaymentDetailsPage,
});

function PaymentDetailsPage() {
  const [activeTab, setActiveTab] = useState<"BANK" | "UPI">("BANK");
  const [formData, setFormData] = useState<PayoutDetails>({
    method: "BANK",
    account_holder_name: "",
    upi_id: "",
    bank_name: "",
    account_number: "",
    ifsc_code: "",
  });

  // NEW: State to store the version from the database
  const [initialData, setInitialData] = useState<PayoutDetails | null>(null);

  const [loading, setLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [modal, setModal] = useState<{
    show: boolean;
    type: "success" | "error";
    message: string;
  }>({
    show: false,
    type: "success",
    message: "",
  });



  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await payoutService.getDetails();

        if (res?.success) {
          const bank = res.data.bank;
          const upi = res.data.upi;

          const method: "BANK" | "UPI" = bank?.account_number ? "BANK" : "UPI";
          setActiveTab(method);

          const fetchedData = {
            method,
            account_holder_name: bank?.account_holder_name || "",
            bank_name: bank?.bank_name || "",
            account_number: bank?.account_number || "",
            ifsc_code: bank?.ifsc_code || "",
            upi_id: upi?.upi_id || "",
          };

          setFormData(fetchedData);
          setInitialData(fetchedData); // Set the baseline for comparison
        }
      } catch (err) {
        console.error("No existing details found in DB", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // NEW: Logic to check if any field is different from the saved data
  const hasChanges = JSON.stringify(formData) !== JSON.stringify(initialData);

  const handleUpdate = async () => {
    setIsUpdating(true);
    try {
      const payload = { ...formData, method: activeTab };
      await payoutService.updateDetails(payload);

      // Reset initialData to current formData so button disables again
      setInitialData({ ...formData });

      setModal({
        show: true,
        type: "success",
        message: `Payout details for ${activeTab} have been updated successfully.`,
      });
    } catch (err) {
      setModal({
        show: true,
        type: "error",
        message: "Failed to update database. Please verify your details and try again.",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  useLayoutEffect(() => {
    document.title = "Payment Details | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-[#3A2A5E] flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        >
          <Loader2 className="text-purple-500 w-12 h-12 opacity-50" />
        </motion.div>
      </div>
    );

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-20 relative overflow-hidden text-left">

      <div className="flex px-2 md:px-6 items-center py-3 bg-[#3A2A5E]/80 backdrop-blur-md sticky top-0 z-40 border-b border-white/5">
        <div className="mx-auto w-full flex items-center">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div className="ml-4">
            <h1 className="text-xl font-black uppercase tracking-tight italic leading-none">
              Payout Details
            </h1>
            <p className="text-[10px] text-[#C084FC] font-bold uppercase tracking-widest mt-1">
              Settlement Identity
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 mt-8 space-y-6 relative z-10">
        <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl">
          {(["BANK", "UPI"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative cursor-pointer flex-1 py-3 text-xs font-black transition-all duration-300 uppercase tracking-widest ${activeTab === tab ? "text-white" : "text-gray-500"}`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-[#4B3774] rounded-xl shadow-lg shadow-[#4B3774]/40"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{tab === "BANK" ? "Bank Account" : "UPI ID"}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="bg-white/3 backdrop-blur-md border border-white/5 rounded-[2.5rem] p-8 space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="bg-[#4B3774]/20 p-3 rounded-xl border border-purple-500/20">
                <Sparkles size={20} className="text-[#C084FC]" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Settlement Destination</h4>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                  {hasChanges ? "Unsaved Changes" : "Saved Details Loaded"}
                </p>
              </div>
            </div>

            {activeTab === "BANK" ? (
              <BankDetailForm data={formData} setData={setFormData} />
            ) : (
              <UpiDetailForm data={formData} setData={setFormData} />
            )}

            <button
              disabled={isUpdating || !hasChanges} // FIXED: Disables if no changes
              onClick={handleUpdate}
              className="w-full py-5 cursor-pointer bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] rounded-2xl text-sm font-black uppercase italic tracking-widest hover:scale-[1.01] active:scale-95 transition-all shadow-xl shadow-purple-900/20 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {isUpdating ? <Loader2 className="animate-spin w-5 h-5" /> : "Update"}
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {modal.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="bg-[#1F1B0F]/90 backdrop-blur-2xl border border-white/10 rounded-[3rem] p-10 max-w-sm w-full text-center shadow-2xl relative overflow-hidden"
            >
              <div
                className={`absolute -top-10 -left-10 w-32 h-32 blur-[50px] rounded-full ${modal.type === "success" ? "bg-green-500/10" : "bg-red-500/10"}`}
              />

              <div
                className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 border ${modal.type === "success" ? "bg-green-500/10 border-green-500/20" : "bg-red-500/10 border-red-500/20"}`}
              >
                {modal.type === "success" ? (
                  <CheckCircle2 className="w-10 h-10 text-green-400" />
                ) : (
                  <XCircle className="w-10 h-10 text-red-400" />
                )}
              </div>

              <h3 className="text-2xl font-black italic uppercase text-white mb-2">
                {modal.type === "success" ? "Records Updated" : "System Error"}
              </h3>

              <p className="text-gray-400 text-sm mb-8 leading-relaxed">{modal.message}</p>

              <button
                onClick={() => setModal({ ...modal, show: false })}
                className={`w-full py-4 cursor-pointer rounded-2xl font-black uppercase text-xs tracking-[0.2em] transition-all shadow-lg ${modal.type === "success" ? "bg-white text-black hover:bg-gray-200 shadow-white/5" : "bg-red-500 text-white shadow-red-900/40"}`}
              >
                {modal.type === "success" ? "Confirm" : "Retry"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}