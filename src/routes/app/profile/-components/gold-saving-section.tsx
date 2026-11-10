import { useNavigate } from "@tanstack/react-router";

interface GoldItem {
  img: string;
  title: string;
  action: () => void;
}

export const GoldSection = () => {
  const navigate = useNavigate();

 const goldItems: GoldItem[] = [
    {
      img: "/reward.png",
      title: "Rewards",
      action: () => navigate({ to: "/app/rewards-and-spin/rewards" }),
    },
    {
      img: "/instant.png",
      title: "Gold Savings",
      action: () => navigate({ to: "/app/saving/gold" }),
    },
    {
      img: "/weekly.png",
      title: "Silver Saving",
      action: () => navigate({ to: "/app/saving/silver" }),
    },
    {
      img: "/monthly.png",
      title: "Portfolio Overview",
      action: () => navigate({ to: "/app/profile/portfolio" }),
    },
    // {
    //   img: "/monthly.png",
    //   title: "Platinum Savings",
    //   action: () => navigate({ to: "/app/saving/platinum" }),
    // },
    {
      img: "/referral.png",
      title: "Refer & Earn",
      action: () => navigate({ to: "/app/rewards-and-spin/referral" }),
    },
    {
      img: "/withdrawal.png",
      title: "Withdraw Saving",
      action: () => navigate({to: "/app/forms/withdrawal"}) // ✅ popup handled correctly
    },
    {
      img: "/deposit.png",
      title: "Deposit Amount",
      action: () => navigate({ to: "/app/forms/deposit" }),
    },
    {
      img: "/spin.png",
      title: "Spin",
      action: () => navigate({ to: "/app/rewards-and-spin/spin-wheel" }),
    },
  ];

  return (
    <>
      {/* --- MOBILE VIEW --- */}
      <div className="md:hidden">
        <div className="flex items-center gap-3 mb-4 ml-2">
          <div className="h-1.5 w-1.5 bg-yellow-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
          <h2 className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em]">
            Services
          </h2>
        </div>

        <div className="bg-gradient-to-br from-[#33264F] via-[#3A2A5E] to-[#33264F] backdrop-blur-xl px-4 py-6 rounded-[2rem] border border-white/10 shadow-xl">
          <div className="grid grid-cols-4 gap-y-8 gap-x-4 place-items-center">
            {goldItems.map((item, i) => (
              <div
                key={i}
                onClick={item.action}
                className="flex flex-col items-center text-center cursor-pointer active:scale-90 transition-transform"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-10 h-10 mb-2 object-contain drop-shadow-lg"
                />
                <h3 className="text-white/80 text-[9px] font-bold uppercase">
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
            <div className="h-1.5 w-1.5 bg-yellow-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
            <h2 className="text-[10px] font-black text-white/50 uppercase tracking-[0.3em]">
              Services
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {goldItems.map((item, i) => (
            <button
              key={i}
              onClick={item.action}
              className={`group relative overflow-hidden bg-gradient-to-br from-[#3A2A5E] via-[#3A2A5E] to-[#33264F] px-4 py-10 rounded-[2.5rem] border border-white/15 hover:border-white/40 transition-all duration-500 shadow-2xl hover:-translate-y-2 min-h-[180px] flex flex-col cursor-pointer items-center justify-center`}
            >
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all" />

              <img
                src={item.img}
                alt={item.title}
                className="w-20 h-20 mb-6 object-contain drop-shadow-lg group-hover:scale-110 transition-transform"
              />

              <h3 className="text-white font-black uppercase tracking-widest">
                {item.title}
              </h3>

              <div className="mt-4 h-1 w-8 bg-white/20 rounded-full group-hover:w-16 group-hover:bg-yellow-500 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
};
