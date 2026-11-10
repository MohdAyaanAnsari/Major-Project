import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useLayoutEffect } from "react";
import {
    ArrowLeft,
    TrendingUp,
} from "lucide-react";
// import { getProfile } from "@/api/profile";

export const Route = createFileRoute("/app/saving/selection/")({
    component: SelectionGlass,
});

function SelectionGlass() {
    // const [totalWealth, setTotalWealth] = useState<any>(null)
    const navigate = useNavigate();

    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    useLayoutEffect(() => {
        document.title = "Assest Selection | TooBux | Save Right, Shine Bright";

        window.scrollTo(0, 0);
        if ("scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }
    }, []);


    return (
        <div className="min-h-screen m-auto max-w-7xl text-white font-sans pb-24 relative overflow-hidden">
            {/* BACKGROUND DECORATION */}
            <div className="absolute top-[-5%] right-[-5%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10" />

            {/* HEADER */}
            <div className="flex items-center px-2 md:px-6 py-3 backdrop-blur-xl sticky top-0 z-50 border-b border-white/5">
                <div className="w-full mx-auto flex items-center">
                    <div
                        onClick={() => window.history.back()}
                        className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-300" />
                    </div>
                    <div className="ml-4">
                        <h1 className="text-xl font-black tracking-tight leading-none text-white/90">
                            Choose How you Invest
                        </h1>
                        {/* <span className="text-[10px] text-purple-400 font-bold uppercase tracking-widest mt-1">
                            Select your investment vehicle
                        </span> */}
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            <div className="max-w-6xl  mx-auto px-6 mt-8 lg:mt-12">
                <div className="grid pb-8 grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* --- LEFT SIDE: PORTFOLIO SUMMARY --- */}
                    <div className="hidden lg:block lg:col-span-6 h-full lg:sticky lg:top-28">
                        <div className="hidden lg:flex flex-[1.5] flex-col justify-center items-start space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
                            <div className="space-y-4">
                                <h2 className="text-5xl lg:text-6xl font-black tracking-tighter leading-[0.9]">
                                    Precision picks for <br />
                                    <span className="bg-linear-to-r from-yellow-100 to-yellow-400 bg-clip-text text-transparent italic">
                                        Serious Growth
                                    </span>
                                </h2>
                            </div>
                            <div className="relative w-full max-w-lg">
                                <div className="absolute top-0 -left-4 w-72 h-72 bg-yellow-500/10 rounded-full blur-3xl" />
                                <img src="/U.png" alt="Wealth Assets" className="relative w-full h-auto object-contain rounded-3xl mix-blend-lighten opacity-80" />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: ASSET LIST */}
                    <div className="lg:col-span-6 space-y-4">
                        <div className="flex items-center justify-between mb-2 px-2">
                            <h2 className="text-2xl font-black italic tracking-tighter flex items-center gap-3">
                                <TrendingUp className="text-purple-400" /> Buy Assets
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-5">
                            {assets.map((asset) => (
                                <div
                                    key={asset.name}
                                    onClick={() => navigate({ to: `/app/saving/${asset.route}` })}
                                    className="group relative overflow-hidden backdrop-blur-3xl border border-white/10 hover:border-purple-500/40 hover:bg-white/10 transition-all duration-300 rounded-4xl cursor-pointer"
                                    style={{ backgroundColor: asset.color }}
                                >
                                    {/* Side accent line */}
                                    <div
                                        className="absolute inset-y-0 left-0 w-1 opacity-40"
                                        style={{ backgroundColor: asset.color2 }}
                                    />

                                    <div className="relative z-10 flex items-center justify-between gap-4 p-6 md:p-8">
                                        <div className="flex flex-col items-center gap-6">
                                            <div>
                                                <h3 className="text-xl lg:text-3xl font-black italic uppercase tracking-tight transition-colors">
                                                    {asset.name}
                                                </h3>
                                            </div>
                                            <div>
                                                <h3 className=" bg-white text-sm lg:text-lg font-black tracking-tight text-[#1F1B0F] px-4 py-1 rounded-xl transition-colors">
                                                    Buy Now
                                                </h3>
                                            </div>

                                        </div>

                                        <div className="flex items-center">
                                            <div className="flex items-center justify-center w-15 h-15 md:w-25 md:h-25 rounded-xl transition-all duration-300">
                                                <img
                                                    src={asset.coin}
                                                    alt="coin"
                                                    className="drop-shadow-[0_0_12px_rgba(41,41,41,0.7)]"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            ))}

                            <div
                                className="group relative overflow-hidden bg-white/5 backdrop-blur-3xl border border-white/10 hover:border-purple-500/40 hover:bg-white/10 transition-all duration-300 rounded-4xl cursor-pointer"
                                style={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
                            >
                                {/* Side accent line */}
                                <div
                                    className="absolute inset-y-0 left-0 w-1 opacity-40"
                                    style={{ backgroundColor: 'rgba(255, 255, 255)' }}
                                />

                                <div className="relative z-10 flex items-center justify-between gap-4 p-6 md:p-8">
                                    <div className="flex flex-col items-center gap-6">
                                        <div>
                                            <h3 className="text-xl lg:text-3xl font-black italic uppercase tracking-tight transition-colors">
                                                Platinum
                                            </h3>
                                        </div>
                                        <div>
                                            <h3 className=" bg-white text-sm lg:text-lg font-black tracking-tight text-[#1F1B0F] px-4 py-1 rounded-xl transition-colors">
                                                Comming Soon
                                            </h3>
                                        </div>

                                    </div>

                                    <div className="flex items-center">
                                        <div className="flex items-center justify-center w-15 h-15 md:w-25 md:h-25 rounded-xl transition-all duration-300">
                                            <img
                                                src="/p.png"
                                                alt="coin"
                                                className="drop-shadow-[0_0_12px_rgba(41,41,41,0.7)]"
                                            />
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const assets = [
    {
        name: "Gold",
        color: "rgba(234, 179, 8)",
        color2: "rgba(234, 179, 8)",
        route: "gold",
        coin: "/d.png"
    },
    {
        name: "Silver",
        color: "rgba(148, 163, 184)",
        color2: "rgba(148, 163, 184)",
        route: "silver",
        coin: "/s.png"
    },
    // {
    //     name: "Platinum",
    //     color: "rgba(255, 255, 255, 0.1)",
    //     color2: "rgba(255, 255, 255)",
    //     route: "platinum",
    //     coin: "/p.png"
    // },
];