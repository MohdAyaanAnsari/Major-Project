import { Gift, House, History, Settings } from "lucide-react";
import { Sidebar, PromoModel } from "@/store/store";
import { useNavigate, useLocation } from "@tanstack/react-router";
import Icon from "../../public/ToolBux.png"

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation(); // To track active tab via URL
  const { sidebarOpen, setSidebarOpen } = Sidebar();
  const { setSetting } = PromoModel();

  const navItems = [
    { id: "home", icon: House, label: "Home", path: "/app/dashboard" },
    { id: "StartSaving", icon: Gift, label: "Start Savings", path: "/app/saving/selection" },
    { id: "transaction", icon: History, label: "Transactions", path: "/app/history" },
    { id: "setting", icon: Settings, label: "Settings", path: "/app/profile" },
  ];

  const handleNavigation = (path: string) => {
    navigate({to: path});
    setSidebarOpen(false); // Close mobile sidebar if open
    setSetting(null);      // Reset any active promo modals
  };

  return (
    <>
      {/* --- MOBILE BOTTOM NAV --- */}
      <div className="fixed bottom-4 left-4 right-4 h-16 bg-white/3 backdrop-blur-2xl border border-white/10 rounded-4xl flex justify-around items-center px-2 text-white z-50 md:hidden shadow-[0_8px_32px_0_rgba(0,0,0,0.8)] ring-1 ring-white/5">
  {navItems.map((item) => {
    const isActive = location.pathname === item.path;

    return (
      <button
        key={item.id}
        onClick={() => handleNavigation(item.path)}
        className="flex flex-col items-center justify-center relative w-full h-full"
      >
        {/* Active Indicator Glow */}
        {isActive && (
          <div className="absolute inset-0 bg-purple-500/10 blur-xl rounded-full scale-50" />
        )}

        <item.icon
          size={22}
          className={`transition-all duration-300 relative z-10 ${
            isActive ? "text-[#5b0b80] -translate-y-1 scale-110" : "text-gray-400"
          }`}
        />
        
        <span
          className={`text-[10px] font-black uppercase tracking-widest mt-1 transition-all duration-300 relative z-10 ${
            isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 h-0"
          }`}
        >
          {item.label}
        </span>
      </button>
    );
  })}
</div>

      {/* --- DESKTOP SIDEBAR --- */}
      <nav
        className={`hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col items-stretch justify-start gap-2 p-6 z-50 transition-all duration-500
        bg-[#090318] border-r border-white/5
        ${sidebarOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"}`}
      >
        {/* Logo Area */}
        <div className="flex items-center gap-3 px-4 mb-10">
          <img src={Icon} alt="" width={150} />
        </div>

        {/* Sidebar Buttons */}
        <div className="space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <button
                key={item.id}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group
                ${isActive 
                  ? "bg-[#090318]/10 border border-purple-500/20 text-white" 
                  : "text-gray-400 hover:bg-white/5 hover:text-white border border-transparent"}`}
                onClick={() => handleNavigation(item.path)}
              >
                <item.icon
                  size={20}
                  className={`${
                    isActive ? "text-[#5b0b80]" : "text-gray-400 group-hover:text-white"
                  } transition-colors`}
                />
                <span className="text-sm font-bold">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 bg-[#5b0b80] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Sidebar Footer */}
        <div className="mt-auto px-4 py-4 border-t border-white/5">
          <div className="flex flex-col gap-1">
             <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Platform</p>
             <p className="text-xs text-gray-400">© 2026 TooBux</p>
          </div>
        </div>
      </nav>
    </>
  );
};

export default BottomNav;