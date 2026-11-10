// import { useNavigate } from "@tanstack/react-router";
import { IndianRupee } from "lucide-react";
// import {  CircleChevronRight } from "lucide-react";

export default function Plan() {
  // const navigate = useNavigate();

  const plans = [
    {
      title: "Save Daily",
      price: "50/day",
      img: "/box1.webp",
      color: "from-purple-600 to-indigo-600",
    },
    {
      title: "Save Weekly",
      price: "1000/week",
      img: "/box1.webp",
      color: "from-amber-500 to-orange-600",
    },
    {
      title: "Save Monthly",
      price: "5000/month",
      img: "/box1.webp",
      color: "from-emerald-500 to-teal-600",
    },
  ];

  return (
    <div className="w-full p-4 mt-2">
      <h2 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-4 ml-2">
        Our Savings Plans
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {plans.map((p, i) => (
          <div
            key={i}
            className={`relative flex items-center justify-between p-6 rounded-4xl bg-linear-to-br ${p.color} group cursor-pointer overflow-hidden shadow-xl hover:scale-[1.02] transition-all duration-300`}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12 blur-2xl" />

            {/* Reduced gap from 4 to 2 and added padding right to protect the chevron */}
            <div className="flex items-center gap-2 relative z-10 pr-6 min-w-0">
              <img
                src={p.img}
                className="w-12 h-12 drop-shadow-2xl group-hover:rotate-12 transition-transform shrink-0"
                alt=""
              />
              <div className="min-w-0">
                <h4 className="text-lg font-black text-white leading-tight">
                  {p.title}
                </h4>
                {/* Removed whitespace-nowrap and added flex-wrap to allow the price to move down */}
                <div className="flex flex-wrap items-center gap-x-1 text-xs font-bold text-white/80 mt-1">
                  <span>Starts</span> 
                  <div className="flex items-center gap-0.5">
                    <IndianRupee className="w-3 h-3" /> 
                    {p.price}
                  </div>
                </div>
              </div>
            </div>

            {/* Added shrink-0 to ensure the icon never disappears or squishes */}
            {/* <CircleChevronRight className="w-8 h-8 text-white/40 group-hover:text-white transition-colors shrink-0" /> */}
          </div>
        ))}
      </div>
    </div>
  );
}