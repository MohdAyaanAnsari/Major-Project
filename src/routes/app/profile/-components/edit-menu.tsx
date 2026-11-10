import { showeditMEnu } from "@/store/store";
import { User2, Contact, X } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export const EditMenu = () => {
  const { showEditMenu, menu } = showeditMEnu();
  const navigate = useNavigate();

  interface MenuItem {
    icon: typeof User2;
    label: string;
    action: ()=> void;
  }

  const data: MenuItem[] = [
    { icon: User2, label: "Edit Profile", action: ()=> navigate({to: "/app/forms/change-profile" }) },
    { icon: Contact, label: "Contact Us", action: ()=> navigate({to: "/app/forms/contact-us" }) },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] p-3 animate-in slide-in-from-bottom duration-300 md:hidden">
      {/* Glass Container - Reduced padding from p-6 to p-4 */}
      <div className="bg-black/40 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-4 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        
        {/* Modern Handle Bar - Reduced margin bottom */}
        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-4" />

        {/* Header - Reduced margin bottom */}
        <div className="flex justify-between items-center mb-4 px-1">
          <div className="flex items-center gap-2">
             <div className="h-1 w-1 bg-purple-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
             <span className="text-white/60 text-[9px] font-black tracking-[0.2em]">Menu</span>
          </div>
          <button 
            onClick={() => showEditMenu(!menu)}
            className="p-1 bg-white/5 rounded-lg border border-white/10 active:scale-90 transition-transform"
          >
            <X className="w-3.5 h-3.5 text-gray-400" />
          </button>
        </div>

        {/* List - Reduced gap between items */}
        <ul className="flex flex-col gap-1.5">
          {data.map(({ icon: Icon, label, action }, i) => (
            <li
              key={i}
              onClick={action}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] border border-white/5 transition-all cursor-pointer active:bg-white/10 active:border-white/20 group"
            >
              {/* Reduced icon plate size */}
              <div className="p-1.5 bg-purple-500/10 rounded-lg border border-purple-500/10">
                <Icon className="w-4 h-4 text-purple-400" />
              </div>
              <span className="text-white/80 text-xs font-bold tracking-tight">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};