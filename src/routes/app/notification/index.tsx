import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useLayoutEffect } from "react";
import { 
  BellRing, 
  RotateCcw, 
  ChevronRight,
  Sparkles,
  ArrowLeft,
  Settings,
  Loader2,
  Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuthGuard } from "@/hooks/useAuthGuard";
import { 
  getInboxNotifications, 
  getTransactionNotifications, 
  getUnreadCount,      // Added
  markInboxRead,       // Added
  markTransactionsRead, // Added
  NotificationItem as INotification 
} from "@/api/notification";

export const Route = createFileRoute("/app/notification/")({
  component: NotificationsPage,
});

type Tab = "Inbox" | "Transaction";

function NotificationsPage() {
  const canRender = useAuthGuard();
  const [activeTab, setActiveTab] = useState<Tab>("Inbox");
  
  const [notifications, setNotifications] = useState<INotification[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  
  // States for tab badges
  const [unreadInbox, setUnreadInbox] = useState(0);
  const [unreadTxn, setUnreadTxn] = useState(0);

useLayoutEffect(() => {
  document.title = "Notifications | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);



  // 1. Fetch unread counts for badges
  const fetchCounts = async () => {
    try {
      const res = await getUnreadCount();
      if (res.success) {
        setUnreadInbox(Number(res.inbox_unread));
        setUnreadTxn(Number(res.transaction_unread));
      }
    } catch (e) {
      console.error("Failed to fetch unread counts");
    }
  };

  // 2. Main Effect: Fetch list + Mark as Read
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        // Fetch list
        const data = activeTab === "Inbox" 
          ? await getInboxNotifications() 
          : await getTransactionNotifications();
        setNotifications(data);

        // Mark as Read for the active tab
        if (activeTab === "Inbox") {
          await markInboxRead();
          setUnreadInbox(0); // Clear local badge immediately
        } else {
          await markTransactionsRead();
          setUnreadTxn(0); // Clear local badge immediately
        }
      } catch (error) {
        console.error(`Failed to fetch ${activeTab} notifications:`, error);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    fetchCounts(); // Update badges on tab switch
  }, [activeTab]);

  if (!canRender) return null;

  return (
    <div className="min-h-screen max-w-7xl m-auto mb-12 text-white font-sans pb-10 relative overflow-hidden">

      {/* STICKY HEADER */}
      <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-md sticky top-0 z-30 border-b border-white/5">
        <div className="w-full mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <div
                onClick={() => window.history.back()}
                className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
              >
                <ArrowLeft className="w-5 h-5 text-gray-400" />
            </div>
            <div className="ml-4">
              <h1 className="text-xl font-black tracking-tight leading-none">Notifications</h1>
              <span className="text-[10px] text-[#C084FC] font-bold  tracking-widest mt-1">Updates & Rewards</span>
            </div>
          </div>

          <Link 
            to="/app/notification/notification-settings"
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 mt-6 space-y-6 relative z-10">
        
        {/* TAB SWITCHER WITH BADGES */}
        <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl">
          {(["Inbox", "Transaction"] as Tab[]).map((tab) => {
            const count = tab === "Inbox" ? unreadInbox : unreadTxn;
            
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative flex-1 py-3 text-sm font-black transition-all duration-300  tracking-widest flex items-center justify-center gap-2 ${
                  activeTab === tab ? "text-white" : "text-gray-500"
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-r from-[#A855F7] to-[#3B82F6] rounded-xl shadow-lg shadow-[#A855F7]/40"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
                
                {/* DYNAMIC TAB BADGE */}
                {count > 0 && activeTab !== tab && (
                  <span className="relative z-10 bg-red-600 text-white text-[10px] h-5 w-6 rounded-full flex items-center justify-center">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* CONTENT AREA */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <Loader2 className="w-8 h-8 animate-spin text-[#C084FC] mb-2" />
                <p className="text-[10px] font-bold tracking-widest uppercase">Fetching {activeTab}...</p>
              </div>
            ) : isError ? (
              <div className="p-8 text-center bg-red-500/5 border border-red-500/20 rounded-3xl">
                <p className="text-sm text-red-400">Unable to load notifications.</p>
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 opacity-30">
                <Inbox className="w-10 h-10 mb-3" />
                <p className="text-xs font-bold uppercase tracking-widest">No Notifications Found</p>
              </div>
            ) : (
              <>
                {/* Featured Banner only for Inbox */}
                {activeTab === "Inbox" && (
                  <div className="bg-linear-to-br from-[#A855F7]/20 to-transparent border border-white/10 rounded-4xl p-6 relative overflow-hidden group">
                     <div className="flex items-center justify-between relative z-10">
                        <div>
                            <h3 className="text-[#C084FC] text-[10px] font-black uppercase tracking-widest">Featured</h3>
                            <p className="text-lg font-bold leading-tight mt-1">Check back for <br/>new offers!</p>
                        </div>
                        <div className="bg-[#A855F7]/30 p-4 rounded-full border border-[#A855F7]/20">
                            <Sparkles className="text-[#C084FC]" />
                        </div>
                     </div>
                  </div>
                )}

                {notifications.map((item) => (
                  <NotificationItem 
                    key={item.id} 
                    icon={activeTab === "Inbox" ? <BellRing size={18} /> : <RotateCcw size={18} />} 
                    title={item.title} 
                    desc={item.message} 
                    time={formatDate(item.created_at)} 
                    color={activeTab === "Inbox" ? "purple" : "blue"} 
                  />
                ))}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// Utility to format ISO date
const formatDate = (dateString: string) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).replace(',', '');
  } catch (e) {
    return dateString;
  }
};

function NotificationItem({ icon, title, desc, time, color }: any) {
  const colorMap: any = {
    purple: "bg-gradient-to-r from-[#A855F7] to-[#3B82F6]20 text-[#C084FC] border-[#A855F7]/20",
    blue: "bg-blue-600/20 text-blue-400 border-blue-500/20",
    yellow: "bg-yellow-600/20 text-yellow-400 border-yellow-500/20",
  };

  return (
    <div className="group bg-white/3 hover:bg-white/6 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex items-center justify-between transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl border transition-transform group-hover:scale-110 ${colorMap[color] || colorMap.purple}`}>
          {icon}
        </div>
        <div className="flex flex-col">
          <h4 className="font-bold text-sm tracking-tight">{title}</h4>
          <p className="text-xs text-gray-400 leading-snug mt-0.5">{desc}</p>
          <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter mt-1">{time}</span>
        </div>
      </div>
      <ChevronRight className="text-gray-700 group-hover:text-purple-500 transition-colors" size={18} />
    </div>
  );
}