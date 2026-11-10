import { User2, Shield, LucideIcon, ChevronRight } from "lucide-react";
import { modelType, view } from "../../../../store/store";
import { useNavigate } from "@tanstack/react-router";
import { useLayoutEffect, useState } from "react";
import { getKycStatus, KycResponse } from "@/api/kyc";
import { getNomineeStatus, NomineeResponse } from "@/api/nominee";

interface SettingCardItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  trigger: modelType | view;
  type: "modal" | "page";
  action: () => void;
  bgClass: string;
  isKyc?: boolean;
}

export const NomineeSection = () => {
  const navigate = useNavigate();
  const [kycData, setKycData] = useState<KycResponse | null>(null);
  const [nomineeData, setNomineeData] = useState<NomineeResponse | null>(null);

  useLayoutEffect(() => {
    const loadProfile = async () => {
      try {
        // const kyc = await getKycStatus();
        // const nominee = await getNomineeStatus();
        // setKycData(kyc);
        // setNomineeData(nominee);
      } catch (err) {
        console.error("Failed to load profile:", err);
        setKycData(null);
        setNomineeData(null);
      }
    };
    loadProfile();
  }, []);

  const cards: SettingCardItem[] = [
    {
      id: 1,
      title: nomineeData?.nominee_kyc?.status === "pending" 
      ? "View Nominee Details" :
      nomineeData?.nominee_kyc?.status === "approved"
      ? "View Nominee Details"
      : "Add a nominee to your account" ,
      description: nomineeData?.nominee_kyc?.status === "pending"
        ? "Details of the nominee linked to your account for future security"
        : "Safeguard your saving for the future",
      icon: User2,
      trigger: "Add a Nominee",
      type: "modal",
      action: () => navigate({ to: "/app/forms/add-nominee" }),
      bgClass: "from-[#4B3774] to-[#3A2A5E] shadow-[#4B3774]/20",
    },
    {
      id: 2,
      title: "Get verified",
      description: "Complete your KYC to unlock more features",
      icon: Shield,
      trigger: "KYCVerify" as view,
      type: "page",
      action: () => navigate({ to: "/app/forms/verify-kyc" }),
      bgClass: "from-[#4B3774] to-[#3A2A5E] shadow-[#4B3774]/20",
      isKyc: kycData?.kyc?.status === "pending" ? true : false,
    },
  ];

  // Business Rule Logic (UI untouched)
  /*
  const visibleCards = cards.filter((card) => {
    if (card.isKyc) {
      return !kycData; // show KYC only if not verified
    }
    return true; // show Nominee only if not added
  });
  */
  
  // Using `cards` directly instead of `visibleCards` to show all cards
  const visibleCards = cards;

  // if (kycData === null || nomineeData === null) {
  //   return null; // or shimmer skeleton
  // }

  return (
    <div className="space-y-4 md:space-y-0">
      {/* --- MOBILE VIEW --- */}
      <div className="flex flex-col gap-4 md:hidden">
        {visibleCards.map((card) => (
          <button
            key={card.id}
            onClick={card.action}
            className={`relative overflow-hidden w-full p-5 rounded-[1.5rem] bg-gradient-to-br ${card.bgClass} border border-white/10 shadow-lg text-left active:scale-[0.98] transition-transform`}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/20 shrink-0">
                  <card.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex flex-col">
                  <h4 className="text-white text-[15px] font-black leading-tight tracking-tight">
                    {card.title}
                  </h4>
                  <p className="text-white/70 text-[11px] font-medium mt-0.5 tracking-wide uppercase">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ChevronRight className="text-white/50 w-5 h-5 shrink-0" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* --- DESKTOP VIEW --- */}
      <div
        className={`hidden md:grid gap-8 ${
          visibleCards.length === 1
            ? "grid-cols-1"
            : "md:grid-cols-1"
        }`}
      >
        {visibleCards.map((card) => (
          <button
            key={card.id}
            onClick={card.action}
            className={`group relative overflow-hidden text-left min-h-[160px] flex items-center p-5 rounded-[2rem] bg-gradient-to-br ${card.bgClass} border border-white/20 shadow-2xl hover:scale-[1.01] transition-all duration-500 cursor-pointer w-full`}
          >
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-[80px] pointer-events-none group-hover:bg-white/20 transition-all duration-700" />

            <div className="flex items-center gap-6 relative z-10 w-full">
              <div className="flex-shrink-0 p-5 bg-white/10 backdrop-blur-xl rounded-[1.25rem] border border-white/30 shadow-inner group-hover:bg-white/20 transition-all duration-300">
                <card.icon className="w-6 h-6 text-white drop-shadow-md" />
              </div>

              <div className="flex-1 pr-4">
                <h4 className="text-white text-lg font-extrabold leading-tight tracking-tight drop-shadow-sm">
                  {card.title}
                </h4>
                <p className="text-white/80 text-[11px] font-semibold mt-2 tracking-widest uppercase leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/20 transition-colors">
                <ChevronRight className="text-white w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};