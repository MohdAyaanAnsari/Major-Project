import { useEffect, useLayoutEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { getKycStatus, KycResponse } from "@/api/kyc";

// Import local components
import { KYCVerified } from "./-components/KYCVerified";
import { KYCPending } from "./-components/KYCPending";
import { KYCForm } from "./-components/KYCForm";

export const Route = createFileRoute("/app/forms/verify-kyc/")({
  component: KYCVerify,
});

function KYCVerify() {
  const canRender = useAuthGuard();
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [docType, setDocType] = useState<string>("");
  const [docNumber, setDocNumber] = useState<string>("");
  const [kycData, setKycData] = useState<KycResponse | null>(null);
  const [loading, setLoading] = useState(true);

useLayoutEffect(() => {
  document.title = "KYC Verification | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);


  useEffect(() => {
    const fetchKyc = async () => {
      try {
        const res = await getKycStatus();
        setKycData(res);
      } catch {
        setKycData({ success: false });
      } finally {
        setLoading(false);
      }
    };
    fetchKyc();
  }, []);

  const handleDocNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  let value = e.target.value.toUpperCase();

  if (docType === "aadhaar") {
    value = value.replace(/\D/g, "").slice(0, 12); // only digits
  } else if (docType === "pan") {
    value = value.replace(/[^A-Z0-9]/g, "").slice(0, 10);
  } else if (docType === "passport") {  // <-- fixed typo
    value = value.replace(/[^A-Z0-9]/g, "").slice(0, 8);
  }

  setDocNumber(value);
};


  // if (!canRender) return null;
  if (loading) return <div className="text-center text-white mt-20 font-black uppercase tracking-widest animate-pulse">Initializing Security...</div>;

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white relative overflow-hidden font-sans">

      {/* Persistent Header */}
      <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="w-full mx-auto flex items-center">
          <div onClick={() => window.history.back()} className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div className="ml-4 text-left">
            <h1 className="text-md md:text-lg font-black tracking-tight leading-none ">KYC Verification</h1>
            <p className="text-[9px] text-[#C084FC] font-bold  tracking-[0.2em] mt-1">Identity Management</p>
          </div>
          <div className="ml-auto flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span className="hidden md:block text-[10px] font-black text-green-400 uppercase">Secure</span>
          </div>
        </div>
      </div>

      {/* Conditional Rendering Logic */}
      {kycData?.success && kycData.kyc?.status === "approved" ? (
        <KYCVerified kyc={kycData.kyc} />
      ) : kycData?.success && kycData.kyc?.status === "pending" ? (
        <KYCPending />
      ) : (
        <KYCForm 
          docType={docType}
          setDocType={setDocType}
          docNumber={docNumber}
          handleDocNumberChange={handleDocNumberChange}
          selectedFile={selectedFile}
          handleFileChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setSelectedFile(file.name);
          }}
          removeFile={(e) => {
            e.preventDefault();
            setSelectedFile(null);
          }}
        />
      )}
    </div>
  );
}