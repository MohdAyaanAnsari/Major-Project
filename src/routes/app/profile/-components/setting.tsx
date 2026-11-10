import { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom"
import { 
  MessageCircleCodeIcon, 
  LogOut, Settings, ChevronRight, LucideIcon, X,
} from "lucide-react";
import { logoutUser } from "@/api/authentication";
import { useNavigate } from "@tanstack/react-router";

interface SettingItem {
  icon: LucideIcon;
  label: string;
  action: () => void;
  danger?: boolean;
  isHoverable?: boolean; 
}

export const SettingSection = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLogout = async () => {
    try {
      await logoutUser();
      localStorage.removeItem("token");
      navigate({ to: "/auth/SignIn" });
    } catch (err) {
      console.error("Logout error:", err);
      alert("Failed to logout. Try again.");
    } finally {
      setShowLogoutModal(false);
    }
  };

  const settingItems: SettingItem[] = [
    { 
      icon: MessageCircleCodeIcon, 
      label: "Notification Settings", 
      action: () => navigate({ to: "/app/notification/notification-settings" }), 
      isHoverable: true 
    },
    { 
      icon: LogOut, 
      label: "Logout", 
      action: () => setShowLogoutModal(true), // Trigger modal instead of direct logout
      danger: true 
    },
  ];

  useEffect(() => {
    return () => { if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current); };
  }, []);

  return (
    <>
      {/* Logout Confirmation Modal */}
      {showLogoutModal && createPortal(
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-6">
        {/* Backdrop - added bg-black/60 to ensure visibility over the whole app */}
        <div 
          className="fixed inset-0 backdrop-blur-sm" 
          onClick={() => setShowLogoutModal(false)} 
        />
        
        {/* Modal Content */}
        <div className="relative bg-[#3A2A5E] border border-white/10 w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95 duration-200 z-[10000]">
          <button 
            onClick={() => setShowLogoutModal(false)} 
            className="absolute right-6 top-6 p-2 hover:bg-white/5 rounded-full transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>

          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500 border border-red-500/20">
              <LogOut size={32} />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black italic uppercase text-white">Logout?</h3>
              <p className="text-sm text-gray-400">
                Are you sure you want to end your session?
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full pt-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="py-4 cursor-pointer bg-white/5 text-white rounded-2xl font-black uppercase text-xs hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="py-4 cursor-pointer bg-red-500 rounded-2xl font-black uppercase text-xs text-white hover:bg-red-600"
              >
                Logout Now
              </button>
            </div>
          </div>
        </div>
      </div>,
      document.body // This is the target for the portal
    )}

      {/* Mobile View */}
      <div className="flex flex-col gap-4 p-2 md:hidden">
        <h2 className="text-white text-sm font-extrabold tracking-wide mb-1 px-2">Setting</h2>
        <ul className="flex flex-col gap-1">
          {settingItems.map((item, i) => (
            <li
              key={i}
              onClick={item.action}
              className="flex items-center gap-3 p-3 rounded-xl transition-colors cursor-pointer active:bg-white/10 border border-transparent active:border-white/5"
            >
              <item.icon className={`w-5 h-5 ${item.danger ? "text-red-400" : "text-white/40"}`} />
              <span className={`text-sm font-medium ${item.danger ? "text-red-300" : "text-white/80"}`}>
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop View */}
      <div className="hidden md:block backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative top-10">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#C084FC]" /> Settings
        </h3>
        <ul className="flex flex-col gap-2">
          {settingItems.map((item, i) => (
            <li
              key={i}
              onClick={item.action}
              className={`flex items-center justify-between p-3 rounded-xl border border-white/5 transition-all duration-300 cursor-pointer group 
                ${item.danger ? "hover:bg-red-500/10 hover:border-red-500/20" : "hover:bg-white/5 hover:border-white/20"}`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-5 h-5 transition-colors ${item.danger ? "text-red-500" : "text-white/50 group-hover:text-[#C084FC]"}`} />
                <span className={`text-sm font-medium transition-colors ${item.danger ? "text-red-400" : "text-white/70 group-hover:text-white"}`}>
                  {item.label}
                </span>
              </div>
              <ChevronRight className={`w-4 h-4 transition-colors ${item.danger ? "text-red-900/40 group-hover:text-red-400" : "text-white/20 group-hover:text-white"}`} />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};