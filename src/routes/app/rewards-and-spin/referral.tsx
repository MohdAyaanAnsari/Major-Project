import { useAuthGuard } from "@/hooks/useAuthGuard";
import { createFileRoute } from "@tanstack/react-router";
import {
  Share2,
  Copy,
  Trophy,
  Wallet,
  LinkIcon,
  UserPlus,
  Gift,
  ArrowLeft,
} from "lucide-react";
import { useLayoutEffect, useState } from "react";
import { getReferralData, ReferralData } from "@/api/referral";

export const Route = createFileRoute("/app/rewards-and-spin/referral")({
  component: ReferralPage,
});

function ReferralPage() {
  const canRender = useAuthGuard();

  const [referral, setReferral] = useState<ReferralData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage("Copied to clipboard");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    });
  };

  // Fetch referral data
  useLayoutEffect(() => {
    document.title = "Refer & Earn | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const loadReferral = async () => {
      try {
        setLoading(true);
        const res = await getReferralData();
        setReferral(res);     // bonus = 50 * total referrals

        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to load referral data");
        setLoading(false);
      }
    };

    loadReferral();
  }, []);

  // if (!canRender) return null;

  // if (loading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center text-white">
  //       Loading referral data...
  //     </div>
  //   );
  // }

  // if (error || !referral) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center text-red-500">
  //       {error || "Referral data not available"}
  //     </div>
  //   );
  // }

  const referralCode = referral?.referral_code;
  const referralLink = referral?.referral_link;
  const totalReferrals = referral?.total_referrals;
  const totalPoints = referral?.total_points;

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-10 relative">
      {/* Animated Toast at top */}
      <div
        className={`fixed top-30 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-lg text-white backdrop-blur-md bg-white/10 border border-white/20 transition-all duration-300 ${
          showToast ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
        }`}
      >
        {toastMessage}
      </div>

      <header className="w-full m-auto px-2 md:px-6 py-3 border-b border-white/10 backdrop-blur-md sticky top-0 z-50 flex justify-center">
        <div className="max-w-7xl w-full flex items-center gap-4">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <h1 className="text-xl font-black tracking-tight">Refer & Earn</h1>
        </div>
      </header>

      {/* Main content area with max-w-7xl constraint */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Centered wrapper for the hero and stats cards */}
        <div className="max-w-4xl mx-auto">
          {/* Main Hero Card */}
          <div className="relative group mb-8">
            <div className="absolute -inset-1 bg-linear-to-r from-[#501B85] to-yellow-400 rounded-4xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-[#3A2A5E] border border-white/10 rounded-4xl p-8 md:p-12 overflow-hidden">
              {/* Background Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#4B3774]-600/20 blur-[100px]" />

              <div className="text-center relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-yellow-400 text-xs font-bold tracking-widest mb-6">
                  <Trophy className="w-4 h-4" /> Limited Time: Double Rewards
                </div>

                <h2 className="text-4xl md:text-5xl font-black mb-2 leading-tight">
                  Invite Friends, <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-100 to-yellow-400">
                    Earn Gold Together
                  </span>
                </h2>
                <p className="text-gray-400 max-w-md mx-auto mb-10">
                  Share the wealth! When your friends start saving, both of you
                  unlock premium bonuses.
                </p>

                {/* Referral Code Box */}
                <div className="max-w-md mx-auto space-y-4">
                  <div
                    className="bg-white/5 border border-dashed border-white/20 p-6 rounded-2xl cursor-pointer"
                    // onClick={() => copyToClipboard(referralCode)}
                  >
                    <p className="text-xs text-yellow-400 uppercase font-bold tracking-widest mb-2">
                      Your Referral Code
                    </p>
                    <div className="flex items-center gap-2 bg-[#3A2A5E] px-4 py-3 rounded-xl border border-white/5">
                      <span className="flex-1 text-2xl font-mono font-bold text-white tracking-widest truncate">
                        {referralCode}
                      </span>
                      <Copy className="w-5 h-5 text-yellow-400" />
                    </div>
                  </div>

                  {/* Referral Link Box */}
                  <div className="flex items-center gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 cursor-pointer">
                    <div className="flex-1 px-4 text-sm text-gray-400 truncate text-left">
                      {referralLink}
                    </div>
                    <button
                      // onClick={() => copyToClipboard(referralLink)}
                      className="hidden cursor-pointer md:flex flex-shrink-0 items-center gap-2 bg-linear-to-r from-yellow-100 to-yellow-400 px-4 py-2 rounded-xl text-sm font-bold text-[#1F1B0F] shadow-lg hover:brightness-110 transition"
                    >
                      <LinkIcon className="w-4 h-4" /> Copy Link
                    </button>
                    <button
                      // onClick={() => copyToClipboard(referralLink)}
                      className="md:hidden cursor-pointer flex flex-shrink-0 items-center gap-2 bg-linear-to-r from-yellow-100 to-yellow-400 text-[#1F1B0F] px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:brightness-110 transition"
                    >
                      <LinkIcon className="w-4 h-4" /> Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-12">
            <div className="bg-linear-to-br from-white/5 to-white/2 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row-reverse items-center justify-center md:justify-between relative overflow-hidden">
              <div className="p-2 opacity-30">
                <UserPlus className="w-12 h-12" />
              </div>
              <div className="flex flex-col items-center text-center md:text-left">
                <p className="text-3xl font-black text-white">{totalReferrals}</p>
                <p className="text-[10px] text-gray-400 font-bold tracking-widest">
                  Successful Referrals
                </p>
              </div>
            </div>
            <div className="bg-linear-to-br from-white/5 to-white/2 border border-white/10 p-6 rounded-3xl flex flex-col md:flex-row-reverse items-center justify-center md:justify-between relative overflow-hidden">
              <div className="p-2 opacity-30">
                <Wallet className="w-12 h-12" />
              </div>
              <div className="flex flex-col items-center text-center md:text-left">
                <p className="text-3xl font-black text-yellow-400">
                  {totalPoints}
                </p>
                <p className="text-[10px] text-gray-400  font-bold tracking-widest">
                  Referral Bonus
                </p>
              </div>
            </div>
          </div>

          {/* How it Works Section */}
          <div className="text-center mb-10">
            <h3 className="text-xl font-bold mb-8">How it works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-12 h-12 bg-white/20 border border-white/40 rounded-full flex items-center justify-center mx-auto">
                  <Share2 className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-sm">1. Share Code</h4>
                <p className="text-xs text-gray-400">
                  Send your link or code to your friends.
                </p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-yellow-100/20 border border-yellow-100/40 rounded-full flex items-center justify-center mx-auto">
                  <UserPlus className="w-6 h-6 text-yellow-100" />
                </div>
                <h4 className="font-bold text-sm">2. Friend Joins</h4>
                <p className="text-xs text-gray-400">
                  They sign up and start their first saving goal.
                </p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 bg-yellow-600/20 border border-yellow-500/40 rounded-full flex items-center justify-center mx-auto">
                  <Gift className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="font-bold text-sm">3. Get Rewards</h4>
                <p className="text-xs text-gray-400">
                  Both of you receive bonus instantly!
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}