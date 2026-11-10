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
  const [kycData, setKycData] = useState<KycResponse | null>(null);;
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
  // const [walletData, setWalletData] = useState<{
  //   total_wealth?: number;
  //   total_money?: number;
  //   total_gold_grams?: number;
  //   deposit_balance?: number;
  // }>({});

  // Fetch user data
  useLayoutEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        const kyc = await getKycStatus();
        setKycData(kyc)
        setUserData(data.user);
        // setWalletData(data.wallet);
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
    <div className="min-h-screen max-w-7xl m-auto  pb-4 text-white font-sans flex flex-col relative overflow-hidden">
      {/* --- HEADER --- */}
      <header className="flex items-center justify-between px-2 md:px-6 py-3 bg-[#3A2A5E]/40 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
        <div className=" w-full m-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              onClick={() => navigate({ to: "/app/dashboard" })}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <h1 className="text-[10px] font-black tracking-[0.2em] text-[#C084FC] leading-none mb-1">
                Account
              </h1>
              <p className="text-base font-black">
                {userData.username || "My Profile"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="md:flex hidden bg-white/5 border border-white/10 rounded-xl px-4 py-2 items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">
                System Active
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl flex-1 mx-auto w-full p-5 md:p-8 space-y-8 relative z-10">
        {/* --- USER PROFILE CARD --- */}
        <div className="bg-white/4 backdrop-blur-3xl rounded-[2.5rem] p-6 md:p-8 border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="relative z-10 flex flex-col md:flex-row flex-wrap md:items-center justify-between gap-8">
            <div className="flex items-center gap-5 md:gap-8">
              <div className="relative shrink-0">
                <div className="h-20 w-20 md:h-28 md:w-28 rounded-4xl p-[3px] bg-linear-to-tr from-[#6D4FB0] via-[#3B82F6] to-[#3B82F6] shadow-xl">
                  <div className="h-full w-full rounded-[1.85rem] bg-[#4B3774] flex items-center justify-center overflow-hidden border-4 border-[#4B3774]">
                    {userData.profile_photo ? (
                      <img
                        src={`/api/${userData.profile_photo}`}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <User className="h-10 w-10 md:h-14 md:w-14 text-purple-400/20" />
                    )}
                  </div>
                </div>
                <Link
                  to="/app/forms/change-profile"
                  className="absolute -bottom-1 -right-1 p-2 rounded-xl shadow-2xl border-[3px] border-[#4B3774] transition-all duration-300 active:scale-90 bg-linear-to-tr from-gray-300 via-gray-400 to-gray-500 hover:from-[#6D4FB0] hover:via-[#3B82F6] hover:to-[#3B82F6]"
                >
                  <Edit className="w-3.5 h-3.5 text-black group-hover:text-white transition-colors" />
                </Link>
              </div>

              <div>
                <div className="flex items-center gap-2 md:gap-3">
                  <h3 className="text-md md:text-2xl font-black text-white tracking-tight">
                    {userData.username || "Username"}
                  </h3>
                  {userData.kyc_verified && (
                    <BadgeCheck className="w-5 h-5 md:w-7 md:h-7 text-[#C084FC] fill-blue-400/10" />)}
                </div>
                <p className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-widest">
                  +91 {userData.phone || "0000000000"}
                </p>

                <div className="flex flex-wrap gap-2">
                  {userData.premium_member && (
                    <div className="bg-white/5 px-2 md:px-3 py-1.5 rounded-lg border border-white/5 text-[8px] md:text-[10px] font-black uppercase text-[#C4B5FD] flex items-center gap-2 mt-2">
                      <Zap size={12} className="text-[#C4B5FD]" />
                      Premium
                    </div>
                  )}
                  {kycData?.success && kycData.kyc?.status === "approved" ? (
                    <Link to="/app/forms/verify-kyc" className="bg-white/5 px-2 md:px-3 py-1.5 rounded-lg border border-white/5 text-[8px] md:text-[10px] font-black uppercase text-yellow-200 flex items-center gap-2 mt-2">
                      <Zap size={12} className="text-yellow-200" />
                      KYC Verified
                    </Link>
                  ) : kycData?.success && kycData.kyc?.status === "pending" ? (
                    <Link to="/app/forms/verify-kyc" className="bg-white/5 px-2 md:px-3 py-1.5 rounded-lg border border-white/5 text-[8px] md:text-[10px] font-black uppercase text-yellow-200 flex items-center gap-2 mt-2">
                      <Zap size={12} className="text-yellow-200" />
                      KYC Pending
                    </Link>
                  ) : ""}
                </div>
              </div>
            </div>

            {/* <div className="flex flex-col md:flex-row gap-3 md:gap-4">
              <div className="flex-1 md:w-48 bg-[#4B3774]/60 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">
                  Deposit Balance
                </p>
                <p className="text-xl font-black text-white">
                  ₹{walletData.deposit_balance || "0"}
                </p>
              </div>
              <div className="flex-1 md:w-48 bg-[#4B3774]/60 backdrop-blur-md px-5 py-4 rounded-2xl border border-white/5 hover:border-purple-500/30 transition-colors">
                <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">
                  Total Savings
                </p>
                <p className="text-xl font-black text-white">
                  ₹
                  {walletData.total_wealth}
                </p>
              </div>
            </div> */}
          </div>
        </div>

        {/* --- SECTIONS GRID --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">


            <section>
              <div className="flex items-center gap-3 mb-4 ml-2">
                <div className="h-1.5 w-1.5 bg-[#A855F7] rounded-full" />
                <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">
                  Security & Nominations
                </h2>
              </div>
              <NomineeSection />
            </section>

            <GoldSection />
          </div>

          <div className="space-y-8 h-fit">
            <div className="bg-white/3 lg:w-4xl xl:w-full p-6 rounded-[2.5rem] border border-white/10 backdrop-blur-md">
              <GetHelpSection />
              <div className="h-px bg-white/5 my-6" />
              <SettingSection />
              <div className="h-px bg-white/5 my-6" />
              <VersionSection />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
