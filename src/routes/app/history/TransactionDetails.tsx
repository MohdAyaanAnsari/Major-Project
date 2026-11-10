import { useAuthGuard } from "@/hooks/useAuthGuard";
import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { fetchTransactionHistoryDetail } from "@/api/transaction";
import { downloadInvoice } from "@/api/transaction";
import { ArrowLeft, Check, ShieldCheck, Zap, Copy, Loader2, Download } from "lucide-react";

export const Route = createFileRoute("/app/history/TransactionDetails")({
    validateSearch: (search: Record<string, unknown>) => ({
        id: (search.id as string) || "",
    }),
    component: TransactionDetails,
});

function TransactionDetails() {
    const canRender = useAuthGuard();
    const { id } = useSearch({ from: "/app/history/TransactionDetails" });
    const [loading, setLoading] = useState(true);
    const [detail, setDetail] = useState<any>(null);
    const [isDownloading, setIsDownloading] = useState(false);

    const handleInvoiceDownload = async () => {
        setIsDownloading(true);
        await downloadInvoice(id, `Invoice_${id}.pdf`);
        setIsDownloading(false);
    };

    useEffect(() => {
        const loadDetail = async () => {
            if (!id) return;
            const res = await fetchTransactionHistoryDetail(id);
            if (res.success) setDetail(res.data);
            setLoading(false);
        };
        loadDetail();
    }, [id]);

    if (!canRender) return null;
    if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-violet-500" /></div>;
    if (!detail) return <div className="text-center mt-10">Transaction not found.</div>;

    const summary = detail.transaction_summary;
    const order = detail.orderDetails;

    return (
        <div className="min-h-screen max-w-7xl m-auto text-white relative font-sans">
            {/* Header */}
            <div className="flex items-center px-2 md:px-6 py-3 bg-[#3A2A5E]/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
                <div className="w-full mx-auto flex items-center">
                    <div onClick={() => window.history.back()} className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all">
                        <ArrowLeft className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="ml-4 text-left">
                        <h1 className="text-md md:text-lg font-black tracking-tight leading-none">Transaction Details</h1>
                        <p className="text-[9px] text-[#C084FC] font-bold tracking-[0.2em] mt-1">Verified Transaction Information</p>
                    </div>
                    <div className="ml-auto bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-full">
                        <ShieldCheck className="w-4 h-4 text-green-400" />
                    </div>
                </div>
            </div>

            <main className="max-w-6xl mx-auto p-4 md:p-6 relative z-10 flex flex-col gap-4 pb-24">
                <div className="w-full flex flex-col lg:flex-row justify-center gap-5">
                    <div className="w-full flex flex-col gap-3">
                        {/* Summary Card */}
                        <div className="bg-linear-to-br from-[#3A2A5E] to-[#4B3774] rounded-2xl p-5 flex justify-between items-center shadow-lg border border-white/10">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-yellow-500 rounded-full"><Zap className="w-5 h-5 text-white fill-current" /></div>
                                <div>
                                    {summary.action === "SIP" ?
                                        <h3 className="font-bold text-lg leading-tight">
                                            {summary.sip_frequency}  {summary.action}
                                        </h3>
                                        : <h3 className="font-bold text-lg leading-tight">{summary.action} Purchase</h3>
                                    }
                                    <p className="text-gray-300 text-sm">{detail.metal_type} purchased</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-xl font-bold">₹{summary.amount}</div>
                                <div className="text-gray-300 text-xs">{summary.totalGrams} g</div>
                            </div>
                        </div>

                        {/* Status Timeline */}
                        <div className="bg-white/5 rounded-3xl p-6 shadow-lg border border-white/10">
                            <h2 className="text-lg font-bold mb-8">Transaction Status</h2>
                            <div className="space-y-10 relative">
                                <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-violet-400/50" />
                                {detail.transaction_status.map((step: any, idx: number) => (
                                    <div key={idx} className="flex items-start justify-between relative z-10">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-8 h-8 rounded-full ${step.status === 'SUCCESS' ? 'bg-gradient-to-r from-[#A855F7] to-[#3B82F6]' : 'bg-gray-600'} border-4 border-white/30 flex items-center justify-center ring-1 ring-[#A855F7]/30`}>
                                                <Check className="w-4 h-4 text-[#1F1B0F]" strokeWidth={4} />
                                            </div>
                                            <span className="font-semibold text-gray-100">{step.title}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="bg-[#A855F7]/40 text-[#B4A9CC] px-3 py-1 text-center rounded-lg text-sm font-bold border border-[#A855F7]/30">{step.status}</div>
                                            <div className="text-[10px] text-gray-400 mt-1">{new Date(step.time).toLocaleString()}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Details Card */}
                    <div className="w-full bg-white/5 rounded-3xl p-6 shadow-lg border border-white/10 space-y-6">
                        <div>
                            <h2 className="text-lg font-bold mb-4">Order Details</h2>
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">Quantity</span>
                                    <span className="font-medium">{order.priceBreakdown.quantity} g</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-300">Rate</span>
                                    <span className="font-medium">₹{order.priceBreakdown.rate}/g</span>
                                </div>
                                {order.priceBreakdown.extraAdded > 0 ?
                                    <div className="bg-[#A855F7]/30 border border-[#A855F7]/30 rounded-xl p-3 flex justify-between items-center">
                                        <span className="text-[#B4A9CC] text-sm font-bold">Extra added</span>
                                        <span className="text-[#B4A9CC] font-bold">+₹{order.priceBreakdown.extraAdded}</span>
                                    </div> : ""}

                                <div className="pt-2 flex justify-between items-center border-t border-white/10">
                                    <span className="font-bold">Total Amount</span>
                                    <span className="text-xl font-bold">₹{order.priceBreakdown.totalAmount}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-white/5">
                            <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">Transaction IDs</div>
                            <div className="flex justify-between items-start">
                                <span className="text-sm text-gray-300">Metal ID</span>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-mono text-gray-100">{order.transactionDetails.metalTransactionId}</span>
                                    <Copy className="w-4 h-4 text-gray-400 cursor-pointer" onClick={() => navigator.clipboard.writeText(order.transactionDetails.metalTransactionId)} />
                                </div>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-300">Paid via</span>
                                <span className="font-bold text-[#B4A9CC]">{order.transactionDetails.paidVia}</span>
                            </div>
                            <button
                                onClick={handleInvoiceDownload}
                                disabled={isDownloading}
                                className="w-full cursor-pointer py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-2xl flex items-center justify-center gap-2 transition-colors border border-white/5 disabled:opacity-50"
                            >
                                {isDownloading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <Download className="w-5 h-5" />
                                )}
                                {isDownloading ? "Generating..." : "Invoice"}
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}