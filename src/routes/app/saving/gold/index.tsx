import { useState, useEffect, useCallback, useLayoutEffect } from "react"
import { ArrowLeft, Radio, Ticket, X } from "lucide-react"
import confetti from 'canvas-confetti';
import {
    InstantGold,
    DailyGold,
    WeeklyGold,
    MonthlyGold,
} from "./engines"

import {
    getIsCoupon,
    getCouponStatus,
    applyCoupon,
    removeCoupon,
} from "@/api/coupon"

import { createFileRoute } from "@tanstack/react-router"
import { getMetalPrice } from "@/api/gold"
import { AnimatePresence, motion } from "framer-motion"

export const Route = createFileRoute("/app/saving/gold/")({
    component: GoldSavingPage,
})

const tabs = ["INSTANT", "DAILY", "WEEKLY", "MONTHLY"] as const
type TabKey = typeof tabs[number]

const purities = ["24K", "22K", "18K"] as const
type GoldPurity = typeof purities[number]

function GoldSavingPage() {
    const [activeTab, setActiveTab] = useState<TabKey>("INSTANT")
    const [activePurity, setActivePurity] = useState<GoldPurity>("24K")
    const [metalPrices, setMetalPrices] = useState<any>(null)
    const [headerAction, setHeaderAction] = useState<React.ReactNode>(null)
    const [isCoupon, setIsCoupon] = useState<0 | 1>(0)
    const [isCouponApplied, setIsCouponApplied] = useState(false)
    const [showCouponPopup, setShowCouponPopup] = useState(false);

    const fetchCouponInfo = useCallback(async () => {
        try {
            const [couponRes, statusRes] = await Promise.all([
                getIsCoupon(),
                getCouponStatus(),
            ])

            if (couponRes?.success) {
                setIsCoupon(couponRes.isCuppon)
            }

            if (statusRes?.success) {
                setIsCouponApplied(statusRes.couponApplied)
            }
        } catch (err) {
            console.error("Coupon fetch failed", err)
        }
    }, [])

    useEffect(() => {
        // 1. Fetch immediately on mount
        fetchCouponInfo();

        // 2. Set up the interval to fetch every 1000ms (1 second)
        const intervalId = setInterval(() => {
            fetchCouponInfo();
        }, 1000);

        // 3. Clean up the interval when the component unmounts
        return () => clearInterval(intervalId);
    }, [fetchCouponInfo]);

    useEffect(() => {
        isCoupon ? handleApplyCoupon() : ""
    }, [isCoupon])
    
    useEffect(() => {
        if (activeTab === "INSTANT") {
            isCoupon ? handleApplyCoupon() : ""
        }
    }, [activeTab, isCoupon])


    const handleApplyCoupon = async () => {
        try {
            const res = await applyCoupon();
            if (res?.success) {
                setIsCouponApplied(true);
                setShowCouponPopup(true);

                // 🔥 Identical Confetti Logic
                const end = Date.now() + 1.5 * 500;
                const colors = ['#fbbf24', '#ffffff', '#10b981']; // Gold, White, Emerald

                (function frame() {
                    confetti({
                        particleCount: 3,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0, y: 0.6 },
                        colors: colors
                    });
                    confetti({
                        particleCount: 3,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1, y: 0.6 },
                        colors: colors
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                }());
            }
        } catch (err) {
            console.error("Apply coupon failed", err);
        }
    };

    const handleRemoveCoupon = async () => {
        try {
            const res = await removeCoupon({ remove: true })
            if (res?.success) {
                setIsCouponApplied(false)
            }
        } catch (err) {
            console.error("Remove coupon failed", err)
        }
    }

    const fetchAll = useCallback(async () => {
        try {
            const res = await getMetalPrice()
            if (res?.success) {
                setMetalPrices(res.data)
            }
        } catch (err) {
            console.error("Fetch failed", err)
        }
    }, [])

    useEffect(() => {
        fetchAll()
        const interval = setInterval(fetchAll, 5000)
        return () => clearInterval(interval)
    }, [fetchAll])

    // Reset header menu on tab/purity change
    useEffect(() => {
        setHeaderAction(null)
    }, [activeTab, activePurity])

    const livePricePerGram = (() => {
        if (!metalPrices) return null
        switch (activePurity) {
            case "24K": return metalPrices.price_per_gram_gold24K
            case "22K": return metalPrices.price_per_gram_gold22K
            case "18K": return metalPrices.price_per_gram_gold18K
            default: return null
        }
    })()

    useLayoutEffect(() => {
        document.title = "Saving in Gold | TooBux | Save Right, Shine Bright";
        window.scrollTo(0, 0);
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
    }, []);

    return (
        <div className="min-h-screen pb-10 md:pb-0 m-auto max-w-7xl text-white overflow-x-hidden">
            {/* HEADER */}
            <div className="flex items-center justify-between px-2 md:px-6 py-3 border-b border-white/5">
                <div className="flex items-center">
                    <div
                        onClick={() => window.history.back()}
                        className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="ml-4">
                        <h1 className="text-lg md:text-2xl font-black  text-yellow-400">
                            Saving in Gold
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="inline-flex items-center gap-1 px-1 py-1 md:px-4 md:py-2 bg-white/10 border border-white/10 rounded-full">
                        <span className="text-red-500 animate-pulse">
                            <Radio size={15} />
                        </span>
                        <span className="text-green-400 text-[8px] md:text-xs font-black">
                            ₹{livePricePerGram?.toLocaleString() || "..."}
                            <span className="text-gray-400 text-[9px] lowercase ml-0.5">/g</span>
                        </span>
                    </div>
                    {headerAction}
                </div>
            </div>

            <div className="max-w-6xl m-auto">
                {/* PURITY SWITCH */}
                <div className="w-full mx-auto px-5 md:px-10 mt-6">
                    <div className="inline-flex bg-white/5 border border-white/10 rounded-full p-1 gap-1">
                        {purities.map((purity) => (
                            <button
                                key={purity}
                                onClick={() => setActivePurity(purity)}
                                className={`px-5 py-2 rounded-full text-[10px] font-black tracking-widest transition-all
                                    ${activePurity === purity
                                        ? "bg-yellow-400 text-[#1F1B0F]"
                                        : "text-gray-400 hover:text-yellow-400"
                                    }`}
                            >
                                {purity}
                            </button>
                        ))}
                    </div>
                </div>

                {/* TABS NAVIGATION */}
                <div className="w-full mx-auto px-5 md:px-10 mt-8">
                    <div className="relative flex bg-white/5 border border-white/10 rounded-2xl p-1 overflow-hidden">
                        <div
                            className="absolute top-1 left-1 h-[calc(100%-0.5rem)] w-[calc(25%-0.15rem)] bg-yellow-400 rounded-xl transition-transform duration-300 ease-in-out shadow-md shadow-yellow-400/20"
                            style={{ transform: `translateX(${tabs.indexOf(activeTab) * 100}%)` }}
                        />
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`cursor-pointer relative z-10 flex-1 py-3 rounded-xl text-xs font-black tracking-widest transition-colors duration-200
                                    ${activeTab === tab ? "text-[#1F1B0F]" : "text-gray-400 hover:text-white"}`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ENGINES */}
                <div className="mt-6">
                    {activeTab === "INSTANT" && (
                        <InstantGold
                            livePrice={livePricePerGram}
                            purity={activePurity}
                            onRefresh={fetchAll}
                            isCoupon={isCoupon}
                            isCouponApplied={isCouponApplied}
                            onApplyCoupon={handleApplyCoupon}
                            onRemoveCoupon={handleRemoveCoupon}
                        />

                    )}
                    {activeTab === "DAILY" && (
                        <DailyGold
                            livePrice={livePricePerGram}
                            purity={activePurity}
                            onRefresh={fetchAll}
                            setHeaderAction={setHeaderAction}
                            isCoupon={isCoupon}
                            isCouponApplied={isCouponApplied}
                            onApplyCoupon={handleApplyCoupon}
                            onRemoveCoupon={handleRemoveCoupon}
                        />
                    )}
                    {activeTab === "WEEKLY" && (
                        <WeeklyGold
                            livePrice={livePricePerGram}
                            purity={activePurity}
                            onRefresh={fetchAll}
                            setHeaderAction={setHeaderAction}
                            isCoupon={isCoupon}
                            isCouponApplied={isCouponApplied}
                            onApplyCoupon={handleApplyCoupon}
                            onRemoveCoupon={handleRemoveCoupon}
                        />
                    )}
                    {activeTab === "MONTHLY" && (
                        <MonthlyGold
                            livePrice={livePricePerGram}
                            purity={activePurity}
                            onRefresh={fetchAll}
                            setHeaderAction={setHeaderAction}
                            isCoupon={isCoupon}
                            isCouponApplied={isCouponApplied}
                            onApplyCoupon={handleApplyCoupon}
                            onRemoveCoupon={handleRemoveCoupon}
                        />
                    )}

                    {/* POPUP: EXACT SAME ANIMATION AS SILVER */}
                    <AnimatePresence>
                        {showCouponPopup && (
                            <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-hidden">
                                {/* 1. Backdrop */}
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setShowCouponPopup(false)}
                                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                                />

                                {/* 2. Practical Effect: Spreading Sparkles Layer */}
                                <div className="absolute inset-0 pointer-events-none">
                                    {[...Array(12)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            className="absolute left-1/2 top-1/2 text-yellow-400/60"
                                            initial={{ x: 0, y: 0, scale: 0 }}
                                            animate={{
                                                x: (Math.random() - 0.5) * 800,
                                                y: (Math.random() - 0.5) * 800,
                                                scale: [0, 1.5, 0],
                                                opacity: [0, 1, 0],
                                                rotate: Math.random() * 360
                                            }}
                                            transition={{
                                                duration: 2.5,
                                                repeat: Infinity,
                                                delay: i * 0.15,
                                                ease: "easeOut"
                                            }}
                                        >
                                        </motion.div>
                                    ))}
                                </div>

                                {/* 3. Modal Content */}
                                <motion.div
                                    initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
                                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                    exit={{ scale: 0.5, opacity: 0, y: 100 }}
                                    transition={{ type: "spring", damping: 15, stiffness: 200 }}
                                    className="relative w-full max-w-sm overflow-hidden bg-[#3A2A5E] border-3 border-dashed border-white/30 rounded-[2.5rem] p-8 text-center shadow-[0_0_50px_rgba(34,197,94,0.3)]"
                                >
                                    <motion.div
                                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                                        transition={{ repeat: Infinity, duration: 2 }}
                                        className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/20 blur-[80px]"
                                    />

                                    <button
                                        onClick={() => setShowCouponPopup(false)}
                                        className="absolute top-5 right-5 p-2 text-gray-500 hover:text-white transition-colors z-50"
                                    >
                                        <X size={20} />
                                    </button>

                                    <motion.div
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="relative mx-auto w-24 h-24 mb-6"
                                    >
                                        <div className="absolute inset-0 bg-green-500/30 rounded-full animate-ping" />
                                        <div className="relative flex items-center justify-center w-full h-full bg-gradient-to-br from-green-400 to-emerald-600 rounded-full shadow-lg">
                                            <Ticket className="text-[#1F1B0F] w-12 h-12" />
                                        </div>
                                    </motion.div>

                                    <motion.div
                                        initial={{ y: 10, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 0.3 }}
                                    >
                                        <span className="text-emerald-400 font-bold tracking-[0.2em] text-xs uppercase mb-2 block">Congratulations!</span>
                                        <h3 className="text-2xl font-black italic uppercase tracking-tight text-white mb-2">
                                            Coupon Applied!
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed mb-8">
                                            Great choice! Your discount has been applied. You are now getting the <span className="text-green-400 font-bold">best possible price</span> for your gold purchase.
                                        </p>
                                    </motion.div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setShowCouponPopup(false)}
                                        className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl transition-colors hover:bg-emerald-50"
                                    >
                                        Continue Saving
                                    </motion.button>
                                </motion.div>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}

export default GoldSavingPage;