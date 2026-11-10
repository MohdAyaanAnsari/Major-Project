// import { TrendingUp, History, ArrowLeft, Loader2 } from "lucide-react"; // Added Loader2
// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useAuthGuard } from "@/hooks/useAuthGuard";
// import { getMyPoints, RewardNotification } from "@/api/points"; // Import new API and Interface
// import { useState, useEffect, useLayoutEffect } from "react";

// export const Route = createFileRoute("/app/my-points/")({
//   component: MyPoints,
// });

// function MyPoints() {
//   const canRender = useAuthGuard();

//   // State for the API data
//   const [totalPoints, setTotalPoints] = useState<number>(0);
//   const [activities, setActivities] = useState<RewardNotification[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

// useLayoutEffect(() => {
//   document.title = "My Points | TooBux | Save Right, Shine Bright";

//     window.scrollTo(0, 0);
//     if ("scrollRestoration" in window.history) {
//       window.history.scrollRestoration = "manual";
//     }
//   }, []);


//   useEffect(() => {
//     const fetchPointsData = async () => {
//       try {
//         setLoading(true);
//         const res = await getMyPoints();
//         setTotalPoints(res.data.total_points);
//         setActivities(res.data.latest_notifications);
//       } catch (err) {
//         console.error("Failed to fetch points", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPointsData();
//   }, []);

//   if (!canRender) return null;

//   return (
//     <div className="min-h-screen max-w-7xl m-auto text-white font-sans relative overflow-hidden">

//       {/* --- PREMIUM HEADER --- */}
//       <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
//         <div className="w-full mx-auto flex items-center">
//           <div
//             onClick={() => window.history.back()}
//             className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
//           >
//             <ArrowLeft className="w-5 h-5 text-gray-400" />
//           </div>
//           <div className="ml-4">
//             <h1 className="text-lg md:text-xl font-black tracking-tight leading-none ">
//               My Points
//             </h1>
//             <p className="text-[10px] text-[#C084FC] font-bold  tracking-widest mt-1">
//               Reward Wallet
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* --- CONTENT SECTION --- */}
//       <div className="relative z-10 max-w-4xl mx-auto px-4 pt-8 pb-12">
//         {/* Main Points Card */}
//         <section className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-white/3 backdrop-blur-2xl p-10 md:p-16 shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)] mb-8 text-center">
//           <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#A855F7]/30 to-transparent" />
          
//           <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.5em] text-white/40 mb-4">
//             Current Balance
//           </p>

//           <h2 className="text-7xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-white to-white/40 drop-shadow-2xl">
//             {loading ? "---" : totalPoints.toLocaleString()}
//           </h2>

//           <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
//             <TrendingUp className="w-4 h-4" />
//             <span className="text-xs font-bold uppercase tracking-widest">
//               Total Reward Points
//             </span>
//           </div>
//         </section>

//         {/* Action Buttons */}
//         <div className="grid grid-cols-2 gap-6 mb-12">
//           <Link to="/app/rewards-and-spin/rewards" className="group relative overflow-hidden py-5 text-center rounded-4xl bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] text-white font-black uppercase tracking-[0.2em] text-xs shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
//             Earn Points
//           </Link>
//           <Link to="/app/my-points/converter" className="py-5 text-center rounded-4xl bg-white/5 backdrop-blur-md border border-white/10 text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-white/10 transition-all">
//             Use Points
//           </Link>
//         </div>

//         {/* Activity Section */}
//         <div className="space-y-6">
//           <div className="flex items-center gap-3 ml-2">
//             <History className="w-5 h-5 text-[#C084FC]" />
//             <h3 className="text-sm font-black tracking-[0.3em] text-white/60">
//               Recent Activity
//             </h3>
//           </div>

//           <div className="space-y-3">
//             {loading ? (
//               <div className="flex justify-center py-10">
//                 <Loader2 className="w-6 h-6 animate-spin text-white/20" />
//               </div>
//             ) : activities.length > 0 ? (
//               activities.map((item) => (
//                 <HistoryItem
//                   key={item.id}
//                   title={item.title}
//                   message={item.message}
//                   date={new Date(item.created_at).toLocaleDateString("en-US", {
//                     month: "short",
//                     day: "2-digit",
//                     year: "numeric",
//                   })}
//                   points={item.points}
//                 />
//               ))
//             ) : (
//               <div className="text-center py-10 rounded-4xl bg-white/3 border border-dashed border-white/10">
//                 <p className="text-xs text-white/30 uppercase tracking-widest font-bold">No Recent Activity</p>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// const HistoryItem = ({
//   title,
//   message,
//   date,
//   points,
// }: {
//   title: string;
//   message: string;
//   date: string;
//   points: number;
// }) => (
//   <div className="group flex justify-between items-center p-6 rounded-4xl bg-white/3 border border-white/5 hover:border-white/20 transition-all cursor-pointer">
//     <div className="flex-1 pr-4">
//       <p className="text-sm font-bold text-white/90 group-hover:text-white">
//         {title}
//       </p>
//       <p className="text-[10px] text-white/50 mt-0.5 line-clamp-1">
//         {message}
//       </p>
//       <p className="text-[9px] font-medium uppercase tracking-widest text-white/30 mt-2">
//         {date}
//       </p>
//     </div>
//     <div className="text-right">
//        <p className="text-lg font-black text-green-400">+{points}</p>
//     </div>
//   </div>
// );