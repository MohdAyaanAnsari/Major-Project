// import { Link } from "@tanstack/react-router";
// import { X, Zap, ArrowRight, ShieldCheck, Truck } from "lucide-react";
// import { useEffect, useState } from "react";

// interface SavingsPopupProps {
//   isOpen: boolean;
//   onClose: () => void;
//   userName?: string;
// }

// const SavingsPopup = ({
//   isOpen,
//   onClose,
//   userName = "Saver",
// }: SavingsPopupProps) => {
//   const [shouldRender, setShouldRender] = useState(isOpen);

//   useEffect(() => {
//     if (isOpen) setShouldRender(true);
//   }, [isOpen]);

//   const handleTransitionEnd = () => {
//     if (!isOpen) setShouldRender(false);
//   };

//   if (!shouldRender) return null;

//   const benefits = [
//     {
//       icon: <Zap className="w-5 h-5 text-purple-400" />,
//       text: "Your savings will be fully automatic.",
//     },
//     {
//       icon: <ShieldCheck className="w-5 h-5 text-green-400" />,
//       text: "Withdraw anytime instantly",
//     },
//     {
//       icon: <Truck className="w-5 h-5 text-blue-400" />,
//       text: "Get gold delivered at home",
//     },
//   ];

//   return (
//     <div
//       onTransitionEnd={handleTransitionEnd}
//       // Changed items-end to items-center and added p-4 for mobile spacing
//       className={`fixed inset-0 z-100 flex items-center justify-center h-screen p-4 bg-black/70 backdrop-blur-md transition-opacity duration-300 ease-in-out ${
//         isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//       }`}
//     >
//       {/* Container: Now a floating card on both Mobile and Desktop */}
//       <div
//         className={`relative w-full max-w-lg rounded-[2.5rem] p-6 md:p-8 shadow-2xl border border-white/10 transition-all duration-300 ease-out ${
//           isOpen 
//             ? "translate-y-0 opacity-100 scale-100" 
//             : "translate-y-12 opacity-0 scale-95"
//         }`}
//       >
//         {/* Close Button */}
//         <button
//           onClick={onClose}
//           className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
//         >
//           <X className="w-5 h-5 text-gray-400" />
//         </button>

//         {/* Content */}
//         <div className="text-center md:text-left">
//           <h2 className="text-2xl md:text-3xl font-black leading-tight text-white mb-6 pr-8 tracking-tight">
//             Hey <span className="text-purple-400">{userName}</span>, here’s why 
//             you should start saving now
//           </h2>

//           {/* Benefits List */}
//           <div className="space-y-3 mb-8">
//             {benefits.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 transition-all"
//               >
//                 <div className="p-2.5 rounded-xl bg-[#2a1f3d] shadow-inner">
//                   {item.icon}
//                 </div>
//                 <p className="text-gray-200 font-bold text-sm md:text-base text-left">
//                   {item.text}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* CTA Button */}
//           <Link to="/app/saving/daily-saving"
//             className="w-full py-5 bg-linear-to-r from-purple-600 to-indigo-600 hover:brightness-110 text-white font-black text-lg rounded-2xl shadow-xl shadow-purple-900/40 flex items-center justify-center gap-3 transition-all active:scale-[0.96] mb-8 uppercase tracking-widest"
//           >
//             Start Saving <ArrowRight className="w-5 h-5" />
//           </Link>

//           {/* Social Proof Footer */}
//           <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-4 py-4 border-t border-white/5">
//             <div className="flex -space-x-3">
//               {['A', 'B', 'C'].map((initial, i) => (
//                 <div
//                   key={i}
//                   className="w-9 h-9 rounded-full border-2 border-[#1e162e] bg-linear-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-[10px] font-black shadow-lg"
//                 >
//                     {initial}
//                 </div>
//               ))}
//             </div>
//             <div className="text-center md:text-left">
//                 <p className="text-[9px] font-black text-purple-400 uppercase tracking-[0.2em] leading-none mb-1">Join the community</p>
//                 <p className="text-[11px] text-gray-400 font-medium">
//                   Over <span className="text-white font-black">10L+ users</span> are building wealth
//                 </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SavingsPopup;