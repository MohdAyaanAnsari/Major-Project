import { useEffect, useState, useRef } from "react";
import { Bell, Menu, Radio, User } from "lucide-react";
import { Sidebar } from "@/store/store";
import { Link, useNavigate } from "@tanstack/react-router";
import { getMetalPrice } from "@/api/gold";
import { getUnreadCount, markInboxRead } from "@/api/notification";

const Header = () => {
  const { toggleSidebar } = Sidebar();
  const navigate = useNavigate();

  const [goldPrice, setGoldPrice] = useState<number | null>(null);
  const [priceDirection, setPriceDirection] = useState<"up" | "down" | null>(null);
  const prevPriceRef = useRef<number | null>(null);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  const fetchHeaderData = async () => {
    try {
      const goldData = await getMetalPrice();
      const newPrice = goldData.data.price_per_gram_gold24K;
      // console.log(goldData.data);
      

      if (prevPriceRef.current !== null) {
        if (newPrice > prevPriceRef.current) setPriceDirection("up");
        else if (newPrice < prevPriceRef.current) setPriceDirection("down");
      }

      prevPriceRef.current = newPrice;
      setGoldPrice(newPrice);

      const countData = await getUnreadCount();
      if (countData.success) {
        setUnreadCount(Number(countData.total_unread));
      }
    } catch (error) {
      console.error("Error updating header data:", error);
    }
  };

  useEffect(() => {
    fetchHeaderData();
    const interval = setInterval(fetchHeaderData, 2000); // every 5 sec
    return () => clearInterval(interval);
  }, []);

  const handleNotificationClick = async (_e: React.MouseEvent) => {
    try {
      await markInboxRead();
      // setUnreadCount(0); 
      navigate({ to: "/app/notification" });
    } catch (error) {
      console.error("Failed to mark notifications as read:", error);
    }
  };

  const priceColor =
    priceDirection === "up"
      ? "text-green-500"
      : priceDirection === "down"
      ? "text-red-500"
      : "text-green-500";

  return (
    <header className="bg-[#3A2A5E]/80 backdrop-blur-xl h-16 flex items-center px-2 md:px-6 justify-between sticky top-0 z-50 w-full border-b border-white/5">
      <div className="flex items-center gap-3">
        <button
          className="hidden md:block py-2 px-3 md:py-2.5 md:px-3.5 cursor-pointer bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all"
          onClick={toggleSidebar}
        >
          <Menu className="h-5 w-5 text-gray-400" />
        </button>

        <Link
          to="/app/profile"
          className="p-2 md:hidden bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all"
        >
          <User className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
        </Link>
      </div>

      {/* LIVE GOLD PRICE */}
      <Link
        to="/app/market-price"
        className="flex items-center bg-[#4B3774] px-2 md:px-5 py-2 rounded-full border border-white/10 shadow-inner"
      >
        <div className="text-red-500 mr-1">
          <Radio size={14}/>
        </div>
        <div className={`text-[10px] text-gray-200 font-black tracking-widest`}>
          {goldPrice ? <span className={`${priceColor}`}>{goldPrice}</span> : ""}/g
        </div>
      </Link>

      <div className="flex items-center gap-2">
        <div
          onClick={()=> navigate({to: "/app/profile"})}
          className="cursor-pointer hidden md:block px-2 md:p-2.5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all"
        >
          <User className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
        </div>

        {/* NOTIFICATION BUTTON */}
        <div
          onClick={handleNotificationClick}
          className="cursor-pointer relative p-2 md:p-2.5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all"
        >
          <Bell className="h-4 w-4 md:h-5 md:w-5 text-gray-400 group-hover:text-white transition-colors" />
          
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold h-4 w-4 md:h-5 md:w-5 flex items-center justify-center rounded-full  animate-in zoom-in duration-300">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </div>

        {/* <div
          onClick={()=> navigate({to: "/app/my-points"})}
          className="cursor-pointer p-2 md:p-2.5 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all"
        >
          <Star className="h-4 w-4 md:h-5 md:w-5 text-gray-400" />
        </div> */}
      </div>
    </header>
  );
};

export default Header;
