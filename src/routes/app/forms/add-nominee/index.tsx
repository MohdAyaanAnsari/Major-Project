import { useEffect, useLayoutEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { getNomineeStatus, NomineeResponse } from "@/api/nominee";

// Local Components
import { NomineePending } from "./-components/NomineePending";
import { NomineeVerified } from "./-components/NomineeVerified";
import { NomineeForm } from "./-components/NomineeForm";

export const Route = createFileRoute("/app/forms/add-nominee/")({
  component: NomineeAdd,
});

export function NomineeAdd() {
  const canRender = useAuthGuard();
  const [loading, setLoading] = useState(true);
  const [nomineeData, setNomineeData] = useState<NomineeResponse | null>(null);

  useLayoutEffect(() => {
    document.title = "Add Nominee | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const fetchNominee = async () => {
      try {
        const res = await getNomineeStatus();
        setNomineeData(res);
      } catch {
        setNomineeData({ success: false });
      } finally {
        setLoading(false);
      }
    };
    fetchNominee();
  }, []);

  // if (!canRender) return null;

  if (loading)
    return (
      <div className="text-center text-white mt-20 font-black tracking-widest animate-pulse">
        Initializing Nominee Security...
      </div>
    );

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white relative overflow-hidden font-sans">

      {/* Header */}
      <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className="w-full mx-auto flex items-center">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>

          <div className="ml-4 text-left">
            <h1 className="text-md md:text-lg font-black tracking-tight leading-none">
              Nominee Verification
            </h1>
            <p className="text-[9px] text-[#C084FC] font-bold tracking-[0.2em] mt-1">
              Beneficiary Management
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            <span className="hidden md:block text-[10px] font-black text-green-400 uppercase">
              Protected
            </span>
          </div>
        </div>
      </div>

      {/* Conditional Rendering */}
      {nomineeData?.success &&
      nomineeData.nominee_kyc?.status === "approved" ? (
        <NomineeVerified nominee={nomineeData.nominee_kyc} />
      ) : nomineeData?.success &&
        nomineeData.nominee_kyc?.status === "pending" ? (
        <NomineePending />
      ) : (
        <NomineeForm />
      )}
    </div>
  );
}
