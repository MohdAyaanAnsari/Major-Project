import { useAuthGuard } from "@/hooks/useAuthGuard";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Gift,
  Coins,
  ChevronRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { useLayoutEffect, useState, useEffect } from "react";
import { getProfile } from "@/api/profile";

export const Route = createFileRoute("/app/rewards-and-spin/rewards")({
  component: Rewards,
});

function Rewards() {
  const canRender = useAuthGuard();
  const navigate = useNavigate();

  const [totalPoints, setTotalPoints] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchPoints = async () => {
      try {
        const data = await getProfile();
        setTotalPoints(data.wallet.total_points);
      } catch (error) {
        console.error("Failed to fetch points:", error);
      } finally {
        setIsLoading(false);
      }
    };

    if (canRender) fetchPoints();
  }, [canRender]);

  const rewards = [
    {
      title: "Welcome Bonus",
      desc: "Get a 10 Points Welcome Bonus",
      img: "/instant.png",
      points: "10",
      accent: "border-green-500/20 text-green-400",
      action: () => {},
    },
    {
      title: "First Sip Bonus",
      desc: "On starting your first saving",
      img: "/d.png",
      points: "50",
      accent: "border-yellow-500/20 text-yellow-500",
      action: () => navigate({ to: "/app/saving/selection" }),
    },
    {
      title: "Refer & Earn",
      desc: "Invite friends & earn rewards",
      img: "/referral.png",
      points: "50",
      accent: "border-orange-500/20 text-orange-400",
      action: () => navigate({ to: "/app/rewards-and-spin/referral" }),
    },
    {
      title: "Spin & Win",
      desc: "Get a free spin every day",
      img: "/spin.png",
      points: "5 to +100",
      accent: "border-[#A855F7]/20 text-[#C084FC]",
      action: () => navigate({ to: "/app/rewards-and-spin/spin-wheel" }),
    },
  ];

  useLayoutEffect(() => {
    document.title = "Reward Hub | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  if (!canRender) return null;

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-10">
      {/* HEADER */}
      <header className="w-full m-auto px-2 md:px-6 py-3 border-b border-white/10 backdrop-blur-md sticky top-0 z-50 flex justify-center">
        <div className="max-w-7xl w-full flex items-center gap-4">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <h1 className="text-xl font-black tracking-tight">Rewards Hub</h1>
        </div>
      </header>

      {/* MOBILE */}
      <div className="lg:hidden max-w-6xl px-5 space-y-6 mt-6">
        <div className="bg-white/3 border border-white/10 rounded-[2.5rem] p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-yellow-500/10 rounded-2xl flex items-center justify-center border border-yellow-500/20">
                <Coins className="w-8 h-8 text-yellow-500" />
              </div>
              <div>
                <h3 className="text-2xl font-black">
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    totalPoints.toLocaleString()
                  )}
                </h3>
                <p className="text-[10px] text-yellow-400 font-bold ">
                  Available Points
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xs font-black uppercase tracking-widest text-gray-500">
            Available Tasks
          </h2>

          {rewards.map((reward, i) => (
            <div
              key={i}
              onClick={reward.action}
              className="bg-white/2 border border-white/10 rounded-4xl p-5 flex items-center gap-4 active:scale-95 transition-all"
            >
              <div className="w-12 h-12 bg-white/5 rounded-xl p-2">
                <img src={reward.img} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-black">{reward.title}</h4>
                <p className="text-[10px] text-gray-500 font-bold">
                  {reward.desc}
                </p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-black text-yellow-500">
                  +{reward.points}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden lg:block max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-12 gap-12">
          <div className="col-span-7 space-y-10">
            <h2 className="text-7xl font-black tracking-tighter">
              Loyalty is <br />
              Pure{" "}
              <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                24K Gold
              </span>
            </h2>

            <div className="bg-white/2 border border-white/10 rounded-[3.5rem] p-14 shadow-2xl relative">
              <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#A855F7]/10 rounded-full blur-[100px]" />

              <div className="relative space-y-10">
                <label className="text-sm uppercase tracking-[0.4em] text-[#C084FC]">
                  Total Points Balance
                </label>
                <h3 className="text-9xl font-black">
                  {isLoading ? "..." : totalPoints.toLocaleString()}
                </h3>
              </div>
            </div>
          </div>

          <div className="col-span-5">
            <div className="bg-white/2 border border-white/5 rounded-[3rem] p-10 space-y-8">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-black  tracking-widest text-gray-500">
                  Available Benefits
                </h3>
                <Gift className="w-5 h-5 text-[#C084FC]" />
              </div>

              {rewards.map((reward, i) => (
                <div
                  key={i}
                  onClick={reward.action}
                  className={`group bg-white/2 border ${reward.accent} rounded-4xl p-6 flex items-center gap-6 hover:bg-white/5 transition-all`}
                >
                  <img src={reward.img} className="w-10 h-10" />
                  <div className="flex-1">
                    <h4 className="font-black">{reward.title}</h4>
                    <p className="text-xs text-gray-500 font-bold">
                      {reward.desc}
                    </p>
                  </div>
                  <ChevronRight />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Rewards;
