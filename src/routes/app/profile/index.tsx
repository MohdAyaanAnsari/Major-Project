import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  User,
  Edit,
  BadgeCheck,
  Zap,
} from "lucide-react";
// import { EditMenu } from "./-components/edit-menu";
// import { showeditMEnu } from "@/store/store";
// import { ForYouSection } from "./-components/for-you-section";
import { GetHelpSection } from "./-components/get-help-section";
import { GoldSection } from "./-components/gold-saving-section";
import { NomineeSection } from "./-components/nominee-section";
import { VersionSection } from "./-components/version";
import { SettingSection } from "./-components/setting";
import { useLayoutEffect, useState } from "react";
import { getProfile } from "@/api/profile";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { getKycStatus, KycResponse } from "@/api/kyc";
import { getNomineeStatus, NomineeResponse } from "@/api/nominee";

export const Route = createFileRoute("/app/profile/")({
  component: Profile,
});

function Profile() {
  const canRender = useAuthGuard();
  const [kycData, setKycData] = useState<KycResponse | null>(null);
  const [nomineedata, setNomineeData] = useState<NomineeResponse | null>(null);
  // const { showEditMenu, menu } = showeditMEnu();
  const navigate = useNavigate();

  // State to store API data
  const [userData, setUserData] = useState<{
    username?: string;
    phone?: string;
    premium_member?: boolean;
    kyc_verified?: boolean;
    nominee?: boolean;
    profile_photo?: string | null;
  }>({});

  // Fetch user data
  useLayoutEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        const kyc = await getKycStatus();
        setKycData(kyc);
        setUserData(data.user);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, []);

  useLayoutEffect(() => {
    document.title = "Profile | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  if (!canRender) return null;

  return (
    <div className="min-h-screen max-w-7xl m-auto pb-4 text-white font-sans flex flex-col relative overflow-hidden">
      
      {/* --- BACKGROUND AMBIENT GLOWS --- */}
      {/* <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F472B6]/15 rounded-full blur-[120px] pointer-events-none" /> */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#9333EA]/20 rounded-full blur-[120px] pointer-events-none" />

      {/* --- HEADER --- */}
      <header className="flex items-center justify-between px-4 md:px-6 py-4 bg-[#2D1B4E]/60 backdrop-blur-xl border-b border-white/10 sticky top-0 z-50 shadow-md">
        <div className="w-full m-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              onClick={() => navigate({ to: "/app/dashboard" })}
              className="p-2.5 bg-white/10 border border-white/15 rounded-xl cursor-pointer hover:bg-white/20 transition-all active:scale-95 shadow-sm"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-[10px] font-black tracking-[0.2em] text-[#F0ABFC] leading-none mb-1 uppercase">
                Account
              </h1>
              <p className="text-base font-black text-white drop-shadow-sm">
                {userData.username || "My Profile"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="md:flex hidden bg-white/10 border border-white/15 rounded-xl px-4 py-2 items-center gap-2 backdrop-blur-md shadow-sm">
              <div className="w-2 h-2 bg-[#4ADE80] rounded-full animate-pulse shadow-[0_0_8px_#4ADE80]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#E9D5FF]">
                System Active
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl flex-1 mx-auto w-full p-5 md:p-8 space-y-8 relative z-10">
        
        {/* --- USER PROFILE CARD --- */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#2D1B4E]/90 via-[#4A1E6D]/80 to-[#6B21A8]/60 backdrop-blur-xl rounded-[2.5rem] p-6 md:p-8 border border-white/20 shadow-[0_20px_50px_rgba(45,27,78,0.5)] group">
          
          {/* Card Ambient Glow Orbs */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#F472B6]/25 rounded-full blur-3xl pointer-events-none group-hover:bg-[#F472B6]/40 transition-all duration-700" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-[#9333EA]/35 rounded-full blur-3xl pointer-events-none group-hover:bg-[#A855F7]/55 transition-all duration-700" />

          <div className="relative z-10 flex flex-col md:flex-row flex-wrap md:items-center justify-between gap-8">
            <div className="flex items-center gap-5 md:gap-8">
              <div className="relative shrink-0">
                <div className="h-20 w-20 md:h-28 md:w-28 rounded-4xl p-[3px] bg-gradient-to-tr from-[#9333EA] via-[#F472B6] to-[#FFE066] shadow-xl">
                  <div className="h-full w-full rounded-[1.85rem] bg-[#3A2A5E] flex items-center justify-center overflow-hidden border-4 border-[#3A2A5E]">
                    {userData.profile_photo ? (
                      <img
                        src={`/api/${userData.profile_photo}`}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-10 w-10 md:h-14 md:w-14 text-[#F472B6]/40" />
                    )}
                  </div>
                </div>
                <Link
                  to="/app/forms/change-profile"
                  className="absolute -bottom-1 -right-1 p-2 rounded-xl shadow-xl border-[3px] border-[#3A2A5E] transition-all duration-300 active:scale-90 bg-gradient-to-r from-[#FFE066] to-[#FFB703] hover:brightness-110"
                >
                  <Edit className="w-3.5 h-3.5 text-[#1F1200]" />
                </Link>
              </div>

              <div>
                <div className="flex items-center gap-2 md:gap-3">
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight drop-shadow-md">
                    {userData.username || "Username"}
                  </h3>
                  {userData.kyc_verified && (
                    <BadgeCheck className="w-5 h-5 md:w-7 md:h-7 text-[#FFE066] fill-[#FFE066]/20" />
                  )}
                </div>
                <p className="text-xs font-bold text-[#E9D5FF] mt-1 uppercase tracking-widest opacity-90">
                  +91 {userData.phone || "0000000000"}
                </p>

                <div className="flex flex-wrap gap-2">
                  {userData.premium_member && (
                    <div className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 text-[8px] md:text-[10px] font-black uppercase text-[#F0ABFC] flex items-center gap-2 mt-2 backdrop-blur-md shadow-sm">
                      <Zap size={12} className="text-[#FFE066]" />
                      Premium
                    </div>
                  )}
                  {kycData?.success && kycData.kyc?.status === "approved" ? (
                    <Link
                      to="/app/forms/verify-kyc"
                      className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 text-[8px] md:text-[10px] font-black uppercase text-[#FFE066] flex items-center gap-2 mt-2 backdrop-blur-md shadow-sm hover:brightness-110 transition-all"
                    >
                      <Zap size={12} className="text-[#FFE066]" />
                      KYC Verified
                    </Link>
                  ) : kycData?.success && kycData.kyc?.status === "pending" ? (
                    <Link
                      to="/app/forms/verify-kyc"
                      className="bg-white/10 px-3 py-1.5 rounded-lg border border-white/20 text-[8px] md:text-[10px] font-black uppercase text-[#FFE066] flex items-center gap-2 mt-2 backdrop-blur-md shadow-sm hover:brightness-110 transition-all"
                    >
                      <Zap size={12} className="text-[#FFE066]" />
                      KYC Pending
                    </Link>
                  ) : ""}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- SECTIONS GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <div className="flex items-center gap-3 mb-4 ml-2">
                <div className="h-1.5 w-1.5 bg-[#F472B6] rounded-full shadow-[0_0_8px_#F472B6]" />
                <h2 className="text-[10px] font-black text-[#F0ABFC] uppercase tracking-[0.3em]">
                  Security & Nominations
                </h2>
              </div>
              <NomineeSection />
            </section>

            <GoldSection />
          </div>

          <div className="space-y-8 h-fit">
            <div className="bg-gradient-to-br from-[#2D1B4E]/80 via-[#4A1E6D]/60 to-[#6B21A8]/40 p-6 rounded-[2.5rem] border border-white/20 ">
              <GetHelpSection />
              <div className="h-px bg-white/10 my-6" />
              <SettingSection />
              <div className="h-px bg-white/10 my-6" />
              <VersionSection />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}