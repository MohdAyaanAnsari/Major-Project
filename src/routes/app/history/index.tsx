import { useAuthGuard } from "@/hooks/useAuthGuard";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useState } from "react";
import {
  ArrowDownCircle,
  ArrowUpCircle,
  Clock,
  ArrowLeft,
} from "lucide-react";
import { fetchMetalTransactions } from "@/api/transaction";
import CustomSelect from "./-components/CustomSelect";

export const Route = createFileRoute("/app/history/")({
  component: History,
});

function History() {
  const canRender = useAuthGuard();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<any>(null);
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const navigate = useNavigate();

  useLayoutEffect(() => {
    document.title = "Transaction History | TooBux | Save Right, Shine Bright";

    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);



  useEffect(() => {
    const load = async () => {
      const res = await fetchMetalTransactions(page, 15);
      if (res.success) {
        setTransactions(res.data);
        setPagination(res.pagination);
        console.log(res.pagination)
      }
    };

    load();
  }, [page]);

  const filtered = transactions.filter((tx) => {
    if (typeFilter && tx.action !== typeFilter) return false;
    if (statusFilter && tx.status !== statusFilter) return false;
    return true;
  });

  const statusColor = (status: string) => {
    if (status === "SUCCESS") return "text-green-400";
    if (status === "PENDING") return "text-yellow-400";
    if (status === "REJECTED") return "text-red-400";
    return "text-gray-400";
  };

  if (!canRender) return null;
  // Group transactions by date
  const groupedTransactions = filtered.reduce((groups: any, tx) => {
    const date = new Date(tx.created_at).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    }).toUpperCase();

    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(tx);
    return groups;
  }, {});
  return (
    <div className="min-h-screen max-w-7xl m-auto text-white font-sans pb-25 md:pb-10 relative overflow-hidden">

      {/* HEADER */}
      <div className="flex items-center px-2 md:px-6 py-3 backdrop-blur-md sticky top-0 z-30 border-b border-white/5">
        <div className="w-full mx-auto flex items-center">
          <div
            onClick={() => window.history.back()}
            className="p-2.5 bg-white/5 border border-white/10 rounded-xl cursor-pointer hover:bg-white/10 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </div>
          <div className="ml-4">
            <h1 className="md:text-xl text-lg font-black tracking-tight leading-none">
              Transaction History
            </h1>
            <span className="text-[10px] text-[#C084FC] font-bold tracking-widest mt-1">
              Monitor Your Gold Growth
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 md:px-10 mt-6 space-y-8 relative z-10">
        {/* PROMO CARD */}
        <div className="bg-white/3 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-[#A855F7]/40 to-transparent" />

          <div className="flex gap-6 items-center">
            <div className="relative shrink-0">
              <div className="absolute -inset-2 bg-[#4B3774]/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <img
                src="/box.png"
                alt="Gold Box"
                className="relative h-20 w-20 md:h-24 md:w-24 object-cover rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="text-left">
              <h3 className="text-sm font-black text-[#C084FC] uppercase tracking-[0.2em] mb-1">
                Save Right, Shine Bright...
              </h3>
              <h4 className="text-lg md:text-xl font-bold tracking-tight">
                Start your Saving{" "}
                <span className="text-gray-300">today</span>
              </h4>
              <p className="text-xs md:text-sm text-gray-400 mt-1 max-w-xs font-medium">
                Automate your wealth and watch your grow every
                second.
              </p>
            </div>
          </div>

          <Link
            to="/app/saving/selection"
            className="w-full md:w-auto px-10 py-4 bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] hover:from-[#A855F7] hover:to-[#6D4FB0] text-white rounded-2xl font-black text-sm transition-all duration-300 shadow-xl shadow-[#A855F7]/40 flex items-center justify-center gap-2"
          >
            Start Saving
          </Link>
        </div>

        {/* FILTERS */}

        <div className="flex justify-between flex-wrap-reverse gap-4">
          {/* PAGINATION */}
          {pagination && (
            <div className="flex justify-center items-center gap-4">
              <button
                disabled={!pagination.hasPrevPage}
                onClick={() => setPage((p) => p - 1)}
                className="px-4 py-2 md:py-0 cursor-pointer bg-white/10 rounded disabled:opacity-30"
              >
                Prev
              </button>
              <span className="text-xs text-[#C084FC]">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              <button
                disabled={!pagination.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
                className="px-4 py-2 md:py-0 cursor-pointer bg-white/10 rounded disabled:opacity-30"
              >
                Next
              </button>
            </div>
          )}

          {/* Replace your old SELECT section with this */}
          <div className="flex flex-col md:flex-row justify-end gap-3">
            <CustomSelect
              placeholder="All Types"
              value={typeFilter}
              onChange={setTypeFilter}
              options={[
                { label: "All Types", value: "" },
                { label: "Investment", value: "DEPOSIT" },
                { label: "Withdraw", value: "WITHDRAW" },
              ]}
            />

            <CustomSelect
              placeholder="All Status"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: "All Status", value: "" },
                { label: "Success", value: "SUCCESS" },
                { label: "Pending", value: "PENDING" },
                { label: "Rejected", value: "REJECTED" },
              ]}
            />
          </div>
        </div>

        {/* TRANSACTION LIST */}
        {/* TRANSACTION LIST */}
        <div className="space-y-6">
          {Object.keys(groupedTransactions).map((date) => (
            <div key={date} className="space-y-3">
              {/* DATE HEADER */}
              <h3 className="text-[10px] font-black tracking-[0.2em] text-gray-500 px-2 uppercase">
                {date}
              </h3>

              <div className="bg-white/2 border border-white/5 rounded-[1.5rem] overflow-hidden shadow-2xl backdrop-blur-sm">
                {groupedTransactions[date].map((tx: any) => (
                  <div
                    key={tx.transaction_id}
                    onClick={() =>
                      navigate({
                        to: tx.action === "DEPOSIT"
                          ? "/app/history/TransactionDetails"
                          : "/app/history/WithdrawalDetails",
                        search: { id: tx.transaction_id }
                      })
                    }
                    className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-all cursor-pointer"
                  >
                    {/* LEFT SIDE: Icon & Primary Info */}
                    <div className="flex items-center gap-4">
                      <div
                        className={`relative p-3 rounded-2xl transition-transform group-hover:scale-110 ${tx.action === "DEPOSIT"
                            ? "bg-green-500/10 border border-green-500/20"
                            : "bg-red-500/10 border border-red-500/20"
                          }`}
                      >
                        {tx.action === "DEPOSIT" ? (
                          <ArrowUpCircle className="w-6 h-6 text-green-400" />
                        ) : (
                          <ArrowDownCircle className="w-6 h-6 text-red-400" />
                        )}
                      </div>

                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-base tracking-tight">
                            {tx.metal_type} <span className="text-xs text-gray-500 font-medium">{tx.metal_type === "GOLD" ? `(${tx.purity})` : ""}</span>
                          </span>
                          <span className="px-1.5 py-0.5 rounded text-[10px] bg-white/10 text-gray-300 font-semibold tracking-wider">
                            {tx.transaction_mode.replace("_", " ")}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400 font-medium italic">
                          Qty: {tx.quantity}g @ ₹{tx.rate}/g
                        </p>
                      </div>
                    </div>

                    {/* RIGHT SIDE: Amount & Status */}
                    <div className="flex flex-row-reverse sm:flex-col items-center sm:items-end justify-between gap-2">
                      <div className="text-left sm:text-right">
                        <p className={`text-lg font-bold ${tx.action === "DEPOSIT" ? "text-green-400" : "text-red-400"}`}>
                          {tx.action === "DEPOSIT" ? "+" : "-"} ₹{tx.amount}
                        </p>
                        <div className="flex items-center gap-1 text-[10px] text-gray-500 sm:justify-end">
                          <Clock size={10} />
                          {new Date(tx.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true })}
                        </div>
                      </div>

                      <div className={`px-2 py-0.5 rounded-md text-[10px] font-black bg-white/5 border border-white/10 ${statusColor(tx.status)}`}>
                        {tx.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
