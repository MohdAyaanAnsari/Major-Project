import { useEffect, useLayoutEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bell, Smartphone, Mail, ShieldCheck, Zap, Info, ArrowLeft } from "lucide-react";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import {
  getNotificationSettings,
  updateNotificationSettings,
  apiToUI,
  uiToAPI,
} from "@/api/notification";

export const Route = createFileRoute("/app/notification/notification-settings")({
  component: NotificationSettingsPage,
});

function NotificationSettingsPage() {
  const canRender = useAuthGuard();  

  const [settings, setSettings] = useState({
    priceAlerts: false,
    rewards: false,
    transactions: false,
    marketing: false,
    emailNotifications: false,
  });

  const [loading, setLoading] = useState(true);

useLayoutEffect(() => {
  document.title = "Notifications Settings | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await getNotificationSettings();
        setSettings(apiToUI(data));
      } catch (error) {
        console.error("Failed to fetch notification settings", error);
      } finally {
        setLoading(false);
      }
    };

    if (canRender) fetchSettings();
  }, [canRender]);

  const toggleSetting = async (key: keyof typeof settings) => {
    const updated = { ...settings, [key]: !settings[key] };
    setSettings(updated);

    try {
      await updateNotificationSettings(uiToAPI(updated));
    } catch (error) {
      console.error("Failed to update notification setting", error);
    }
  };

  if (!canRender || loading) return null;

  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-10">
      {/* Header */}
      <header className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
        <div className="w-full mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <div
              onClick={() => window.history.back()}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </div>
            <div className="ml-4">
              <h1 className="md:text-2xl text-lg font-black tracking-tight leading-none text-white italic">
                Notifications
              </h1>
              <span className="text-[10px] text-[#C084FC] font-bold tracking-widest mt-1 block">
                Manage your alerts & updates
              </span>
            </div>
          </div>
          <Info className="w-5 h-5 text-gray-500 hidden md:block" />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="relative group h-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] rounded-4xl blur opacity-15"></div>
            <div className="relative bg-[#4B3774]/30 border border-white/10 rounded-4xl p-8 h-full flex flex-col justify-center overflow-hidden">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-black mb-2  italic tracking-tight">Stay Updated</h2>
                  <p className="text-gray-400 text-sm max-w-xs">
                    Receive real-time updates about gold prices and exclusive rewards.
                  </p>
                </div>
                <div className="p-4 bg-[#A855F7]/20 rounded-2xl border border-[#A855F7]/30 shrink-0">
                  <Bell className="w-8 h-8 text-[#1F1B0F]" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <h3 className="text-xs font-bold text-gray-500  tracking-[0.2em] ml-2 mb-4">
              Alert Channels
            </h3>
            <div className="bg-white/3 border border-white/10 rounded-4xl p-1 grow">
              <ToggleItem
                icon={<Smartphone className="w-5 h-5 text-purple-400" />}
                title="Push Notifications"
                description="Instantly on your mobile device"
                active={settings.marketing}
                onToggle={() => toggleSetting("marketing")}
              />
              <div className="h-px bg-white/5 mx-6" />
              <ToggleItem
                icon={<Mail className="w-5 h-5 text-blue-400" />}
                title="Email Updates"
                description="Detailed reports and monthly statements"
                active={settings.emailNotifications}
                onToggle={() => toggleSetting("emailNotifications")}
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="text-xs font-bold text-gray-500  tracking-[0.2em] ml-2 mb-4">
            Notification Types
          </h3>
          <div className="bg-white/3 border border-white/10 rounded-4xl p-1 shadow-2xl">
            <ToggleItem
              icon={<Zap className="w-5 h-5 text-yellow-400" />}
              title="Gold Price Alerts"
              description="When gold hits your target price"
              active={settings.priceAlerts}
              onToggle={() => toggleSetting("priceAlerts")}
            />
            <div className="h-px bg-white/5 mx-6" />
            <ToggleItem
              icon={<Smartphone className="w-5 h-5 text-green-400" />}
              title="Rewards & Offers"
              description="Daily deals and milestone bonuses"
              active={settings.rewards}
              onToggle={() => toggleSetting("rewards")}
            />
            <div className="h-px bg-white/5 mx-6" />
            <ToggleItem
              icon={<ShieldCheck className="w-5 h-5 text-indigo-400" />}
              title="Security & Transactions"
              description="Critical account and purchase alerts"
              active={settings.transactions}
              onToggle={() => toggleSetting("transactions")}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

function ToggleItem({ icon, title, description, active, onToggle }: any) {
  return (
    <div 
      className="flex items-center justify-between p-6 cursor-pointer hover:bg-white/5 transition-all rounded-[1.8rem]"
    >
      <div className="flex items-center gap-4">
        {/* Icon Container */}
        <div className="p-3 bg-white/5 rounded-2xl border border-white/10 flex-shrink-0">
          {icon}
        </div>
        
        <div>
          <h4 className="font-black text-sm  tracking-tight italic text-white">
            {title}
          </h4>
          <p className="text-[11px] text-gray-500 font-bold leading-tight mt-0.5">
            {description}
          </p>
        </div>
      </div>

      {/* Toggle Switch */}
      <button
        onClick={onToggle}
        className={`w-10 h-6 cursor-pointer md:max-h-6 rounded-full transition-all relative flex-shrink-0 ${
          active ? "bg-gradient-to-r from-[#A855F7] to-[#3B82F6] shadow-lg shadow-purple-900/40" : "bg-white/15"
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${
            active ? "left-5" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}
