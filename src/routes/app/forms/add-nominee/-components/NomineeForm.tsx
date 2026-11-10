import { useState, useLayoutEffect } from "react";
import {
  ChevronDown,
  Upload,
  UserPlus,
  ShieldCheck,
  CheckCircle2,
  X,
} from "lucide-react";
import { submitNominee } from "@/api/nominee";

export const NomineeForm = () => {
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [relationship, setRelationship] = useState("");
  const [phone, setPhone] = useState("");
  const [docType, setDocType] = useState("");
  const [docNumber, setDocNumber] = useState("");
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [fileObj, setFileObj] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    if ("scrollRestoration" in window.history)
      window.history.scrollRestoration = "manual";
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(val);
    if (val) setErrors((prev) => prev.filter((i) => i !== "phone"));
  };

  const handleDocNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase();
    if (docType === "aadhaar") value = value.replace(/\D/g, "").slice(0, 12);
    else if (docType === "voterid")
      value = value.replace(/\D/g, "").slice(0, 12);
    else if (docType === "pan")
      value = value.replace(/[^A-Z0-9]/g, "").slice(0, 10);
    else if (docType === "passport")
      value = value.replace(/[^A-Z0-9]/g, "").slice(0, 8);
    else value = value.replace(/[^A-Z0-9]/g, "").slice(0, 20);

    setDocNumber(value);
    if (value) setErrors((prev) => prev.filter((i) => i !== "docNumber"));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file.name);
      setFileObj(file);
      setErrors((prev) => prev.filter((i) => i !== "file"));
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.preventDefault();
    setSelectedFile(null);
    setFileObj(null);
    const input = document.getElementById(
      "document_upload"
    ) as HTMLInputElement;
    if (input) input.value = "";
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (isSubmitting) return;

  // Validate fields
  const newErrors: string[] = [];
  if (!fullName) newErrors.push("fullName");
  if (!dob) newErrors.push("dob");
  if (!relationship) newErrors.push("relationship");
  if (!phone) newErrors.push("phone");
  if (!docType) newErrors.push("docType");
  if (!docNumber) newErrors.push("docNumber");
  if (!fileObj) newErrors.push("file");

  if (newErrors.length > 0) {
    setErrors(newErrors);
    return;
  }

  setIsSubmitting(true);
  try {
    const res = await submitNominee({
      nominee_name: fullName,
      nominee_dob: dob,
      nominee_relation: relationship,
      nominee_mobile: phone,
      document_type: docType,
      document_number: docNumber,
      document_image: fileObj!,
    });

    if (res.success) {
      // Reload page only on success
      window.location.reload();
    } else {
      // Optionally show a toast or error message
      console.error("Nominee submission failed:", res.message || "Unknown error");
    }

  } catch (err) {
    console.error("Nominee submit failed:", err);
  } finally {
    setIsSubmitting(false);
  }
};

  const getErrorClass = (field: string) =>
    errors.includes(field)
      ? "border-red-500/60 shadow-[0_0_20px_rgba(239,68,68,0.6)] ring-1 ring-red-500/40 bg-red-500/5"
      : "border-white/10";

  return (
    <div className="relative z-10 max-w-4xl mb-14 mx-auto py-10 px-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-4xl mx-auto bg-white/3 backdrop-blur-2xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.5)] rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-14 border border-white/10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#A855F7]/30 to-transparent" />

        <div className="flex items-center gap-3 mb-10">
          <div className="p-3 bg-purple-500/10 rounded-2xl border border-purple-500/20">
            <UserPlus className="text-[#C084FC] w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-black ">
              Nominee Details
            </h2>
            <p className="text-[10px] text-gray-500  tracking-wider">
              Secure your assets
            </p>
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          {/* ROW 1: FULL NAME & DOB */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            <div className="md:col-span-2">
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Legal Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (e.target.value)
                    setErrors((prev) => prev.filter((i) => i !== "fullName"));
                }}
                className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white focus:border-[#A855F7]/50 outline-none transition-all font-bold ${getErrorClass("fullName")}`}
                placeholder="Enter nominee's full name"
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Date of Birth
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => {
                  setDob(e.target.value);
                  if (e.target.value)
                    setErrors((prev) => prev.filter((i) => i !== "dob"));
                }}
                className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white focus:border-[#A855F7]/50 outline-none transition-all font-bold scheme-dark ${getErrorClass("dob")}`}
              />
            </div>
          </div>

          {/* ROW 2: RELATIONSHIP & PHONE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Relationship
              </label>
              <div className="relative">
                <select
                  value={relationship}
                  onChange={(e) => {
                    setRelationship(e.target.value);
                    if (e.target.value)
                      setErrors((prev) =>
                        prev.filter((i) => i !== "relationship")
                      );
                  }}
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white appearance-none focus:border-[#A855F7]/50 outline-none transition-all font-bold cursor-pointer ${getErrorClass("relationship")}`}
                >
                  <option value="" disabled hidden>
                    Choose Relation
                  </option>
                  {["Father", "Mother", "Spouse", "Son", "Daughter"].map(
                    (rel) => (
                      <option
                        key={rel}
                        value={rel.toLowerCase()}
                        className="bg-[#3A2A5E] text-white"
                      >
                        {rel}
                      </option>
                    )
                  )}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Phone Number
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={handlePhoneChange}
                  className={`w-full bg-white/5 border rounded-2xl pl-6 pr-16 py-4 text-white placeholder-gray-600 focus:border-[#A855F7]/50 outline-none transition-all font-bold ${getErrorClass("phone")}`}
                  placeholder="00000 00000"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black text-[#C084FC] bg-[#A855F7]/10 px-2 py-1 rounded border border-[#A855F7]/20">
                  MOBILE
                </span>
              </div>
            </div>
          </div>

          {/* ROW 3: ID TYPE & DOC NUMBER */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-8 border-t border-white/5">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                ID Proof Type
              </label>
              <div className="relative">
                <select
                  value={docType}
                  onChange={(e) => {
                    setDocType(e.target.value);
                    setDocNumber("");
                    if (e.target.value)
                      setErrors((prev) => prev.filter((i) => i !== "docType"));
                  }}
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white appearance-none focus:border-[#A855F7]/50 outline-none transition-all font-bold cursor-pointer ${getErrorClass("docType")}`}
                >
                  <option value="" disabled hidden>
                    Select ID
                  </option>
                  {["Aadhaar", "Pan", "Passport", "VoterId"].map((doc) => (
                    <option
                      key={doc}
                      value={doc.toLowerCase()}
                      className="bg-[#3A2A5E] text-white"
                    >
                      {doc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
              </div>
            </div>
            <div
              className={
                !docType ? "opacity-40 pointer-events-none" : "opacity-100"
              }
            >
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                {docType
                  ? `${docType.toUpperCase()} Number`
                  : "Document Number"}
              </label>
              <input
                type="text"
                value={docNumber}
                onChange={handleDocNumberChange}
                placeholder={
                  docType === "aadhaar"
                    ? "0000 0000 0000"
                    : docType === "pan"
                      ? "ABCDE1234F"
                      : docType === "passport"
                        ? "A1234567"
                        : docType === "voterid"
                          ? "ABCDE1234F"
                          : "Select Document type first"
                }
                className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:border-[#A855F7]/50 outline-none transition-all font-bold ${getErrorClass("docNumber")}`}
              />
            </div>
          </div>

          {/* ROW 4: UPLOAD PROOF (FULL WIDTH) */}
          <div className="w-full">
            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
              Identity Document Upload
            </label>
            <label
              htmlFor="document_upload"
              className={`flex items-center justify-center gap-3 w-full rounded-2xl border-2 border-dashed transition-all cursor-pointer min-h-[58px] ${
                errors.includes("file")
                  ? "border-red-500/50 bg-red-500/5 shadow-[0_0_15px_rgba(239,68,68,0.2)]"
                  : ""
              } ${selectedFile ? "bg-purple-500/10 border-[#A855F7]/50 text-[#C084FC] py-2" : "bg-white/2 border-white/10 text-gray-400 py-4"}`}
            >
              {selectedFile ? (
                <div className="flex items-center justify-between w-full px-4 gap-2">
                  <div className="flex items-center gap-2 truncate">
                    <CheckCircle2 className="h-4 w-4 text-[#C084FC] shrink-0" />
                    <span className="font-bold text-xs truncate uppercase">
                      {selectedFile}
                    </span>
                  </div>
                  <button
                    onClick={removeFile}
                    className="hover:bg-purple-500/20 p-1.5 rounded-full transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5" />
                  <span className="font-bold text-sm">
                    Upload Proof Document
                  </span>
                </>
              )}
              <input
                type="file"
                id="document_upload"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
        </div>

        <div className="mt-10 md:mt-12 space-y-6">
          <div className="flex items-start gap-3 bg-yellow-500/5 border border-yellow-500/10 rounded-2xl p-4">
            <ShieldCheck className="text-yellow-500/80 w-5 h-5 shrink-0" />
            <p className="text-[10px] font-bold text-yellow-200/60  tracking-wider leading-relaxed">
              Encrypted with bank-grade security protocols.
            </p>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-12 w-full h-16 md:h-20 bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] text-white rounded-4xl font-black  tracking-[0.2em] shadow-2xl hover:scale-[1.01] transition-all disabled:opacity-70"
          >
            {isSubmitting ? "Processing..." : "Submit Nominee Information"}
          </button>
        </div>
      </form>
    </div>
  );
};
