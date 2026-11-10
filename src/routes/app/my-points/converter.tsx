// import { useState, useEffect, useLayoutEffect } from "react";
// import { createFileRoute, useNavigate } from "@tanstack/react-router";
// import {
//   ArrowLeft,
//   Coins,
//   Wallet,
//   ArrowRightLeft,
//   CheckCircle2,
//   XCircle,
//   Loader2,
//   Info,
// } from "lucide-react";
// import { useAuthGuard } from "@/hooks/useAuthGuard";
// import { getPointsBalance, convertPointsToWallet } from "@/api/points";

// export const Route = createFileRoute("/app/my-points/converter")({
//   component: PointConverter,
// });

// function PointConverter() {

//   useLayoutEffect(() => {
//   document.title = "Points Converter | TooBux | Save Right, Shine Bright";

//     window.scrollTo(0, 0);
//     if ("scrollRestoration" in window.history) {
//       window.history.scrollRestoration = "manual";
//     }
//   }, []);

//   const canRender = useAuthGuard();
//   const navigate = useNavigate();

//   // States
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [totalPoints, setTotalPoints] = useState<number>(0);
//   const [conversionRate, setConversionRate] = useState<number>(0); // rupee_per_point
//   const [pointsPerRupee, setPointsPerRupee] = useState<number>(0); // for info display
//   const [inputPoints, setInputPoints] = useState<string>("");
//   const [popup, setPopup] = useState<{ type: "success" | "error"; message: string } | null>(null);

//   // 1. Fetch Points and Dynamic Rates from Backend
//   useEffect(() => {
//     const initData = async () => {
//       try {
//         const res = await getPointsBalance();
//         setTotalPoints(res.data.points.total);
//         setConversionRate(res.data.conversion.rupee_per_point);
//         setPointsPerRupee(res.data.conversion.points_per_rupee);
//         // console.log(res.data.points);
        
//       } catch (err) {
//         console.error("Failed to fetch points data", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     initData();
//   }, []);

//   // 2. Real-time Calculation based on Backend rate
//   const estimatedMoney = (Number(inputPoints) || 0) * conversionRate;

//   const handleConvert = async (e: React.FormEvent) => {
//     e.preventDefault();
//     const pointsToConvert = Number(inputPoints);

//     if (pointsToConvert > totalPoints) {
//       setPopup({ type: "error", message: "Insufficient points balance." });
//       return;
//     }

//     setSubmitting(true);
//     try {
//       const res = await convertPointsToWallet(pointsToConvert);
//       setPopup({ 
//         type: "success", 
//         message: `${res.message}: ₹${res.data.credited_rupees.toFixed(2)} added to wallet.` 
//       });
//       // Refresh local balance
//       setTotalPoints(res.data.remaining_points);
//       setInputPoints("");
//     } catch (err: any) {
//       setPopup({ 
//         type: "error", 
//         message: err.response?.data?.message || "Conversion failed." 
//       });
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   if (!canRender || loading) {
//     return (
//       <div className="min-h-screen bg-[#3A2A5E] flex flex-col items-center justify-center gap-4">
//         <Loader2 className="w-10 h-10 animate-spin text-[#C084FC]" />
//         <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40">Fetching Exchange Rates...</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen max-w-7xl m-auto text-white font-sans relative overflow-hidden pb-20">

//       {/* Popups */}
//       {popup && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
//           <div className="bg-[#3A2A5E] border border-white/10 rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl">
//             {popup.type === "success" ? (
//               <CheckCircle2 className="w-16 h-16 text-green-400 mx-auto mb-4" />
//             ) : (
//               <XCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
//             )}
//             <h3 className="text-xl font-black italic uppercase mb-2">
//               {popup.type === "success" ? "Success" : "Error"}
//             </h3>
//             <p className="text-gray-400 text-sm mb-8 leading-relaxed">{popup.message}</p>
//             <button
//               onClick={() => {
//                 if (popup.type === "success") navigate({ to: "/app/history" });
//                 setPopup(null);
//               }}
//               className="w-full py-4 bg-gradient-to-r from-[#843DCC] to-[#A855F7] rounded-2xl font-black uppercase text-[10px] tracking-widest"
//             >
//               {popup.type === "success" ? "View History" : "Try Again"}
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Header */}
//       <header className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
//         <div className="w-full mx-auto flex items-center">
//           <div onClick={() => window.history.back()} className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer">
//             <ArrowLeft className="w-5 h-5 text-gray-400" />
//           </div>
//           <div className="ml-4">
//             <h1 className="text-lg font-black  tracking-tight">Converter</h1>
//             <p className="text-[10px] text-[#C084FC] font-bold  tracking-widest mt-1">Reward Exchange</p>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-6xl mx-auto px-4 pt-8">
//         {/* Points Display Box */}
//         <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/3 backdrop-blur-2xl p-8 mb-8">
//           <div className="flex justify-between items-start">
//             <div>
//               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-2">Current Points</p>
//               <h2 className="text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
//                 {totalPoints.toLocaleString()}
//               </h2>
//             </div>
//             <div className="p-3 bg-[#A855F7]/10 border border-yellow-500/20 rounded-2xl">
//               <Coins className="w-6 h-6 text-[#C084FC]" />
//             </div>
//           </div>
//         </div>

//         {/* Converter Form */}
//         <form onSubmit={handleConvert} className="space-y-6 bg-white/3 border border-white/10 rounded-[3rem] p-8 backdrop-blur-md">
//           <div className="space-y-4">
//             <div className="flex justify-between items-center px-1">
//               <label className="text-[10px] font-black text-white/40 uppercase tracking-widest">Points to Use</label>
//               <button 
//                 type="button" 
//                 onClick={() => setInputPoints(totalPoints.toString())}
//                 className="text-[10px] cursor-pointer font-black text-[#C084FC] uppercase"
//               >
//                 Max
//               </button>
//             </div>

//             <div className="relative group">
//               <input
//                 type="number"
//                 value={inputPoints}
//                 onChange={(e) => setInputPoints(e.target.value)}
//                 placeholder="0"
//                 className="w-full bg-[#4B3774]/30 border border-white/10 rounded-2xl px-6 py-5 text-3xl font-black outline-none focus:border-[#A855F7]/50 transition-all"
//               />
//               <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[10px] font-black text-white/20 uppercase tracking-widest">Pts</span>
//             </div>

//             <div className="flex justify-center py-2">
//               <ArrowRightLeft className="w-5 h-5 text-[#C084FC] rotate-90" />
//             </div>

//             <div className="bg-[#4B3774]/30 border border-white/5 rounded-2xl p-6 flex justify-between items-center">
//               <div>
//                 <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Wallet Credit</p>
//                 <h4 className="text-3xl font-black text-green-400">₹{estimatedMoney.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h4>
//               </div>
//               <Wallet className="w-8 h-8 text-green-500 opacity-50" />
//             </div>
//           </div>

//           <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-2xl border border-white/5">
//             <Info className="w-4 h-4 text-[#C084FC]" />
//             <p className="text-[10px] font-bold text-white/40 uppercase tracking-tight">
//               Rate: {pointsPerRupee} Points = ₹1.00
//             </p>
//           </div>

//           <button
//             disabled={!inputPoints || Number(inputPoints) <= 0 || submitting}
//             type="submit"
//             className="w-full cursor-pointer py-6 bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] rounded-3xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl disabled:opacity-20 flex justify-center items-center gap-2"
//           >
//             {submitting ? <Loader2 className="animate-spin w-4 h-4" /> : "Convert Now"}
//           </button>
//         </form>
//       </main>
//     </div>
//   );
// }