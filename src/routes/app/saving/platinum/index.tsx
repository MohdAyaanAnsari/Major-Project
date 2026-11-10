// import { ArrowLeft } from "lucide-react"
// import { useEffect, useState } from "react"
// import { getMetalPrice } from "@/api/gold"
// import {
//     InstantPlatinum,
//     DailyPlatinum,
//     WeeklyPlatinum,
//     MonthlyPlatinum,
// } from "./engines"
// import { createFileRoute } from "@tanstack/react-router"
// // import { getProfile } from "@/api/profile"

// export const Route = createFileRoute("/app/saving/platinum/")({
//     component: SilverSavingPage,
// })

// const tabs = ["INSTANT", "DAILY", "WEEKLY", "MONTHLY"] as const
// type TabKey = typeof tabs[number]

// function SilverSavingPage() {
//     const [activeTab, setActiveTab] = useState<TabKey>("INSTANT")
//     const [livePrice, setLivePrice] = useState<number | null>(null)
//     // const [depositBalance, setDepositBalance] = useState<number | null>(null)

//     const fetchAll = async () => {
//         try {
//             const [priceRes] = await Promise.all([
//                 // getProfile(),
//                 getMetalPrice(),
//             ])

//             setLivePrice(priceRes.data.price_per_gram_platinum)
//             // setDepositBalance(profileRes.wallet.deposit_balance)
//         } catch (err) {
//             console.error("Fetch failed", err)
//         }
//     }

//     // 🔥 initial + polling every 5 sec
//     useEffect(() => {
//         fetchAll()

//         const interval = setInterval(fetchAll, 5000)
//         return () => clearInterval(interval)
//     }, [])


//     return (
//         <div className="min-h-screen m-auto max-w-7xl text-white overflow-x-hidden">
//             <div className="flex items-center justify-between px-2 md:px-6 py-3 border-b border-white/5">
//                 <div className="flex items-center">
//                     <div
//                         onClick={() => window.history.back()} className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer">
//                         <ArrowLeft className="w-5 h-5 text-gray-400" />
//                     </div>
//                     <div className="ml-4">
//                         <h1 className="text-lg text-gray-300 md:text-2xl font-black">
//                             Saving in Platinum
//                         </h1>
//                     </div>
//                 </div>

//                 <div className="inline-flex items-center gap-1 px-4 py-2 bg-white/10 border border-white/10 rounded-full">
//                     <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
//                     <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">
//                         <span className="text-green-400 text-xs">
//                             ₹{livePrice}
//                             <span className="text-gray-400 text-[9px] lowercase">/g</span>
//                         </span>
//                     </span>

//                 </div>
//             </div>

//             <div className="max-w-6xl m-auto">

//                 {/* PORTFOLIO CARDS */}
//                 <div className="w-full mx-auto px-5 md:px-10 mt-8">
//                     <div className="relative flex bg-white/5 border border-white/10 rounded-2xl p-1 overflow-hidden">

//                         {/* Sliding white background */}
//                         <div
//                             className="absolute top-1 left-1 h-[calc(100%-0.5rem)]
//                  w-[calc(25%-0.15rem)]
//                  bg-gray-300 rounded-xl
//                  transition-transform duration-300 ease-in-out
//                  shadow-md shadow-white/20"
//                             style={{
//                                 transform: `translateX(${tabs.indexOf(activeTab) * 100}%)`,
//                             }}
//                         />

//                         {/* Tab buttons */}
//                         {tabs.map((tab) => (
//                             <button
//                                 key={tab}
//                                 onClick={() => setActiveTab(tab)}
//                                 className={` cursor-pointer relative z-10 flex-1 py-3 rounded-xl
//           text-xs font-black tracking-widest
//           transition-colors duration-200
//           ${activeTab === tab
//                                         ? "text-[#1F1B0F]"
//                                         : "text-gray-400 hover:text-white"
//                                     }`}
//                             >
//                                 {tab}
//                             </button>
//                         ))}
//                     </div>
//                 </div>


//                 {/* TAB CONTENT */}
//                 <div className="mt-6">
//                     {activeTab === "INSTANT" && <InstantPlatinum livePrice={livePrice}
//                         onRefresh={fetchAll} />}
//                     {activeTab === "DAILY" && <DailyPlatinum onRefresh={fetchAll} />}
//                     {activeTab === "WEEKLY" && <WeeklyPlatinum onRefresh={fetchAll} />}
//                     {activeTab === "MONTHLY" && <MonthlyPlatinum onRefresh={fetchAll} />}
//                 </div>
//             </div>
//         </div>
//     )
// }
