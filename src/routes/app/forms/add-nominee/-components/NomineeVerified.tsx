import { BadgeCheck } from "lucide-react";

export const NomineeVerified = ({ nominee }: { nominee: any }) => {
  const details = [
    { label: "Nominee Name", value: nominee?.nominee_name || "-" },
    { label: "Relation", value: nominee?.nominee_relation || "-" },
    {
      label: "DOB",
      value: nominee?.nominee_dob ? nominee.nominee_dob.split("T")[0] : "-",
    },
    { label: "Document Type", value: nominee?.document_type || "-" },
    { label: "Document Number", value: nominee?.document_number || "-" },
    {
      label: "Verified At",
      value: nominee?.verified_at ? nominee.verified_at.split("T")[0] : "-",
    },
  ];

  return (
    <div className="max-w-3xl p-4 mx-auto mt-5 mb-20 md:mb-0 md:mt-20 relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
      <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl p-8 rounded-3xl text-center overflow-hidden">
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-green-500/10 rounded-full blur-3xl" />
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-4 border border-green-500/20">
            <BadgeCheck className="text-green-400 w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white  italic">
            Nominee KYC Verified
          </h2>
          <p className="text-green-400/80 text-[10px] font-bold  tracking-[0.2em] mt-1">
            Identity Confirmed
          </p>
          <div className="mt-8 space-y-4 text-left">
            {details.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-2 border-b border-white/5 last:border-0"
              >
                <span className="text-gray-400 text-xs font-bold  tracking-wider">
                  {item.label}
                </span>
                <span className="text-gray-100 text-sm font-semibold tracking-tight">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
