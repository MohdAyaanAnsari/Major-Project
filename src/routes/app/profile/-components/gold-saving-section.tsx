import { useNavigate } from "@tanstack/react-router";

interface GoldItem {
  img: string;
  title: string;
  action: () => void;
  gradient: string;
  glowColor: string;
}

export const GoldSection = () => {
  const navigate = useNavigate();

  const goldItems: GoldItem[] = [
    {
      img: "/reward.png",
      title: "Rewards",
      action: () => navigate({ to: "/app/rewards-and-spin/rewards" }),
      gradient: "from-purple-600 to-indigo-600",
      glowColor: "bg-purple-500",
    },
    {
      img: "/instant.png",
      title: "Gold Savings",
      action: () => navigate({ to: "/app/saving/gold" }),
      gradient: "from-amber-500 to-orange-600",
      glowColor: "bg-amber-500",
    },
    {
      img: "/weekly.png",
      title: "Silver Saving",
      action: () => navigate({ to: "/app/saving/silver" }),
      gradient: "from-sky-500 to-blue-600",
      glowColor: "bg-sky-500",
    },
    {
      img: "/monthly.png",
      title: "Portfolio",
      action: () => navigate({ to: "/app/profile/portfolio" }),
      gradient: "from-pink-500 to-rose-600",
      glowColor: "bg-pink-500",
    },
    {
      img: "/referral.png",
      title: "Refer & Earn",
      action: () => navigate({ to: "/app/rewards-and-spin/referral" }),
      gradient: "from-emerald-500 to-teal-600",
      glowColor: "bg-emerald-500",
    },
    {
      img: "/withdrawal.png",
      title: "Withdraw",
      action: () => navigate({ to: "/app/forms/withdrawal" }),
      gradient: "from-violet-600 to-purple-700",
      glowColor: "bg-violet-500",
    },
    {
      img: "/deposit.png",
      title: "Deposit",
      action: () => navigate({ to: "/app/forms/deposit" }),
      gradient: "from-amber-500 to-yellow-600",
      glowColor: "bg-yellow-500",
    },
    {
      img: "/spin.png",
      title: "Spin Wheel",
      action: () => navigate({ to: "/app/rewards-and-spin/spin-wheel" }),
      gradient: "from-fuchsia-600 to-pink-600",
      glowColor: "bg-fuchsia-500",
    },
  ];

  return (
    <>
      {/* --- MOBILE VIEW --- */}
      <div className="md:hidden">
        <div className="flex items-center gap-3 mb-4 ml-2">
          <div className="h-1.5 w-1.5 bg-[#F472B6] rounded-full shadow-[0_0_8px_#F472B6]" />
          <h2 className="text-[10px] font-black text-[#F0ABFC] uppercase tracking-[0.3em]">
            Services
          </h2>
        </div>

        <div className="bg-gradient-to-br from-[#2D1B4E]/90 via-[#4A1E6D]/80 to-[#6B21A8]/60 backdrop-blur-xl px-4 py-6 rounded-[2rem] border border-white/20 shadow-[0_15px_35px_rgba(45,27,78,0.5)]">
          <div className="grid grid-cols-4 gap-y-6 gap-x-3 place-items-center">
            {goldItems.map((item, i) => (
              <div
                key={i}
                onClick={item.action}
                className="flex flex-col items-center text-center cursor-pointer active:scale-95 transition-transform group w-full"
              >
                {/* Saturated Gradient Box */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center p-3 mb-2 border border-white/25 shadow-lg group-hover:scale-105 transition-all relative overflow-hidden`}>
                  <div className={`absolute inset-0 ${item.glowColor}/30 blur-md rounded-2xl pointer-events-none`} />
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] relative z-10"
                  />
                </div>
                {/* Title Below */}
                <h3 className="text-white/95 text-[9px] font-extrabold uppercase tracking-tight leading-tight">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- DESKTOP VIEW --- */}
      <div className="hidden md:block">
        <div className="flex items-center justify-between mb-6 px-2">
          <div className="flex items-center gap-3">
            <div className="h-1.5 w-1.5 bg-[#F472B6] rounded-full shadow-[0_0_8px_#F472B6]" />
            <h2 className="text-[10px] font-black text-[#F0ABFC] uppercase tracking-[0.3em]">
              Services
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {goldItems.map((item, i) => (
            <div
              key={i}
              onClick={item.action}
              className="flex flex-col items-center cursor-pointer group"
            >
              {/* Larger Saturated Gradient Card Container */}
              <div className={`w-full relative overflow-hidden bg-gradient-to-r ${item.gradient} py-10 rounded-[2.5rem] border border-white/25 hover:border-white/50 transition-all duration-500 shadow-[0_15px_35px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)] hover:-translate-y-2 flex flex-col items-center justify-center backdrop-blur-xl`}>
                
                {/* Vibrant Glow Effect */}
                <div className={`absolute -top-16 -right-16 w-36 h-36 ${item.glowColor}/40 rounded-full blur-2xl group-hover:${item.glowColor}/60 transition-all pointer-events-none`} />

                {/* Larger Image */}
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-20 h-20 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)] group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative z-10"
                />
              </div>

              {/* Title Below the Box */}
              <h3 className="text-white font-black uppercase tracking-wider text-xs mt-3 text-center drop-shadow-sm group-hover:text-[#F0ABFC] transition-colors">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};