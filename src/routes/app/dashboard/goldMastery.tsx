import { useState,  useEffect, useLayoutEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Play, Pause, CheckCircle2, Star, Zap, ChevronRight, Award, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/app/dashboard/goldMastery")({
  component: GoldJourneyPage,
});

function GoldJourneyPage() {

  useLayoutEffect(() => {
  window.scrollTo(0, 0);
  if ("scrollRestoration" in window.history) {
    window.history.scrollRestoration = "manual";
  }
}, []);

  
  // State for Video Management
  const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [showQuiz, setShowQuiz] = useState(false);

  const episodes = [
    { id: 1, title: "Why 24K Gold?", duration: "1:00", description: "Learn why digital gold is safer than physical storage and how you can start with just ₹10.", videoUrl: "" },
    { id: 2, title: "Setting Price Alerts", duration: "0:45", description: "Never miss a dip. Learn how to set automated alerts for your target gold price.", videoUrl: "" },
    { id: 3, title: "Instant Withdrawals", duration: "1:15", description: "Convert your gold back to cash and send it to your bank account instantly.", videoUrl: "" },
  ];

  const currentEp = episodes[currentEpisodeIndex];

  // Simulated Video Progress Logic
  useEffect(() => {
    let interval: any;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 99) {
            setIsPlaying(false);
            handleVideoEnd();
            return 100;
          }
          return prev + 1;
        });
      }, 100); // Speed set for demo; adjust for real video duration later
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress]);

  const handleVideoEnd = () => {
    if (!completedLessons.includes(currentEp.id)) {
      setCompletedLessons([...completedLessons, currentEp.id]);
    }
    setShowQuiz(true);
  };

  const handleNextLesson = () => {
    if (currentEpisodeIndex < episodes.length - 1) {
      setCurrentEpisodeIndex(currentEpisodeIndex + 1);
      setProgress(0);
      setShowQuiz(false);
      setIsPlaying(false);
    }
  };

  return (
    <div className="min-h-screen  pb-16 md:pb-0 text-white font-sans relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* --- HEADER --- */}
      <header className="flex items-center p-6 bg-[#1F1B0F]/80 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <div
              onClick={() => window.history.back()}
              className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </div>
            <div className="ml-4">
              <h1 className="text-lg font-black tracking-tight leading-none italic">Master Your Journey</h1>
              <p className="text-[10px] text-purple-400 font-bold tracking-[0.2em] mt-1">
                Episode 0{currentEp.id}: {currentEp.title}
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 bg-white/5 px-4 py-2 rounded-2xl border border-white/10">
            <Award className="w-4 h-4 text-yellow-500" />
            <span className="text-[10px] font-black uppercase tracking-widest">
              {completedLessons.length * 50} / 150 Points Earned
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* --- LEFT: VIDEO PLAYER & CONTENT --- */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative aspect-video rounded-[2.5rem] bg-black/40 border border-white/10 overflow-hidden shadow-2xl group">
             
             {/* Dynamic Video Overlay Content */}
             <div className="absolute inset-0 flex items-center justify-center bg-linear-to-br from-purple-900/40 to-black/60">
                {showQuiz ? (
                  <div className="text-center p-8 bg-white/5 backdrop-blur-xl rounded-4xl border border-white/10 max-w-sm animate-in zoom-in-95 duration-300">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-black italic uppercase">Lesson Complete!</h3>
                    <p className="text-xs text-gray-400 mt-2 mb-6">You've unlocked 50 points. Ready for the next step?</p>
                    <button 
                      onClick={handleNextLesson}
                      className="w-full bg-[#a855f7] py-4 rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-[#9333ea] transition-all"
                    >
                      Next Lesson <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : !isPlaying ? (
                    <button 
                        onClick={() => setIsPlaying(true)}
                        className="w-20 h-20 bg-[#a855f7] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:scale-110 transition-transform active:scale-95"
                    >
                        <Play className="w-8 h-8 text-white fill-current ml-1" />
                    </button>
                ) : null}
             </div>

             {/* Functional Video Controls */}
             <div className="absolute bottom-0 inset-x-0 p-8 bg-linear-to-t from-black/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-6">
                   <button onClick={() => setIsPlaying(!isPlaying)} className="hover:text-purple-400 transition-colors">
                     {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                   </button>
                   <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                     <div className="h-full bg-[#a855f7] transition-all duration-300" style={{ width: `${progress}%` }} />
                   </div>
                   <span className="text-[10px] font-mono text-gray-400">
                     {Math.floor(progress / 100 * 60)}s / {currentEp.duration}
                   </span>
                </div>
             </div>
          </div>

          <div className="p-2">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">{currentEp.title}</h2>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed">{currentEp.description}</p>
          </div>
        </div>

        {/* --- RIGHT: LESSON LIST --- */}
        <aside className="space-y-6">
          <div className="bg-white/3 border border-white/10 rounded-[2.5rem] p-6 backdrop-blur-md">
            <h3 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-6 px-2">Episodes List</h3>
            
            <div className="space-y-3">
              {episodes.map((ep, index) => (
                <button 
                  key={ep.id}
                  disabled={index > completedLessons.length && index !== currentEpisodeIndex}
                  onClick={() => {
                    setCurrentEpisodeIndex(index);
                    setProgress(0);
                    setShowQuiz(false);
                    setIsPlaying(false);
                  }}
                  className={`w-full p-4 rounded-2xl border transition-all flex items-center justify-between group text-left ${
                    currentEpisodeIndex === index 
                    ? "bg-purple-600/20 border-purple-500/50" 
                    : "bg-white/5 border-white/5 hover:border-white/20 disabled:opacity-40"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black ${
                        currentEpisodeIndex === index ? "bg-purple-500 text-white" : "bg-white/10 text-gray-500"
                    }`}>
                      {ep.id}
                    </div>
                    <div>
                      <h4 className={`text-[11px] font-black uppercase tracking-tight ${currentEpisodeIndex === index ? "text-white" : "text-gray-400"}`}>
                        {ep.title}
                      </h4>
                      <p className="text-[9px] text-gray-600 font-bold uppercase">{ep.duration} mins</p>
                    </div>
                  </div>
                  {completedLessons.includes(ep.id) ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                  ) : (
                    <Play className={`w-3 h-3 ${currentEpisodeIndex === index ? "text-white" : "text-gray-600"}`} />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Locked Reward Tracker */}
          <div className="bg-linear-to-br from-indigo-900/40 to-purple-900/40 border border-white/5 rounded-[2.5rem] p-8 relative overflow-hidden">
            <Zap className="absolute -right-4 -bottom-4 w-24 h-24 text-yellow-500/10 rotate-12" />
            <div className="relative z-10">
              <Star className={`w-6 h-6 mb-4 fill-current ${completedLessons.length === episodes.length ? "text-yellow-500" : "text-gray-600"}`} />
              <h4 className="text-sm font-black uppercase italic tracking-tighter">Your Progress</h4>
              <div className="mt-4 flex gap-1">
                {episodes.map((_, i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full ${i < completedLessons.length ? "bg-green-500" : "bg-white/10"}`} />
                ))}
              </div>
              <p className="text-[9px] text-purple-200/60 font-bold mt-4 uppercase tracking-widest">
                {completedLessons.length === episodes.length 
                  ? "Voucher Unlocked! Check your rewards." 
                  : `Complete ${episodes.length - completedLessons.length} more to unlock ₹50.`}
              </p>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}