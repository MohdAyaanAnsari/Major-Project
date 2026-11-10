import { useNavigate } from "@tanstack/react-router";

export const ForYouSection = () => {
  const navigate = useNavigate();

  const items = [
    {
      img: "/daily.png",
      title: "Daily Savings",
      action: () => navigate({ to: "/app/saving/daily-saving" }),
    },
    {
      img: "/instant.png",
      title: "Instant Savings",
      action: () => navigate({ to: "/app/saving/instant-saving" }),
    },
    {
      img: "/spin.png",
      title: "Spins",
      action: () => navigate({ to: "/app/rewards-and-spin/spin-wheel" }),
    },
    {
      img: "/deposit.png",
      title: "Deposit Amount",
      action: () => navigate({ to: "/app/forms/deposit" }),
    },
  ];

  return (
    <>
      {/* Mobile View: High-End Glass Bar */}
      <div className="relative flex justify-between items-center gap-2 bg-white/10 backdrop-blur-xl px-4 py-5 rounded-[2rem] border border-white/20 shadow-xl md:hidden overflow-hidden">
        {/* Subtle decorative glow for mobile */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        
        {items.map((item, index) => (
          <div
            key={index}
            onClick={item.action}
            className="relative z-10 flex flex-col items-center justify-center text-center flex-1 active:scale-90 transition-transform duration-200 cursor-pointer"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-10 h-10 mb-2 object-contain drop-shadow-[0_8px_8px_rgba(0,0,0,0.3)]"
            />
            <h3 className="text-white text-[10px] font-bold tracking-tight uppercase opacity-90">
              {item.title}
            </h3>
          </div>
        ))}
      </div>

      {/* Desktop View: Glass Grid */}
<div className="hidden md:grid md:grid-cols-4 gap-6">
  {items.map((item, index) => (
    <button
      key={index}
      onClick={item.action}
      className="group relative overflow-hidden backdrop-blur-md px-6 py-10 rounded-[2.5rem] border border-white/20 hover:bg-white/15 transition-all duration-500 cursor-pointer shadow-2xl hover:-translate-y-2 min-h-[180px] flex flex-col items-center justify-center"
    >
      {/* Background decorative glass circle - adjusted for better contrast */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
      
      <div className="flex flex-col items-center justify-center text-center relative z-10 w-full">
        {/* Image Container with fixed height to prevent content jumping */}
        <div className="relative mb-6 h-20 flex items-center justify-center">
          {/* Enhanced Glow effect */}
          <div className="absolute inset-0 bg-white/50 blur-2xl rounded-full scale-110 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <img
            src={item.img}
            alt={item.title}
            className="w-20 h-20 relative z-10 object-contain drop-shadow-[0_20px_15px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Title with better vertical spacing */}
        <h3 className="text-white text-lg font-black tracking-wider uppercase leading-tight drop-shadow-md">
          {item.title}
        </h3>
      </div>
    </button>
  ))}
</div>
    </>
  );
};