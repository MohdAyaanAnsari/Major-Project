import React, { useState } from "react";
import { uploadKyc } from "@/api/kyc";
import {
  Fingerprint,
  BadgeCheck,
  ChevronDown,
  FileText,
  X,
  Upload,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

interface KYCFormProps {
  docType: string;
  setDocType: (val: string) => void;
  docNumber: string;
  handleDocNumberChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  selectedFile: string | null;
  handleFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  removeFile: (e: React.MouseEvent) => void;
}

export const KYCForm = ({
  docType,
  setDocType,
  docNumber,
  handleDocNumberChange,
  selectedFile,
  handleFileChange,
  removeFile,
}: KYCFormProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fileObj, setFileObj] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Track errors for empty fields
  const [errors, setErrors] = useState({
    fullName: false,
    email: false,
    phone: false,
    docType: false,
    docNumber: false,
    fileObj: false,
  });

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileChange(e);
      setFileObj(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate fields
    const newErrors = {
      fullName: !fullName.trim(),
      email: !email.trim(),
      phone: !phone.trim(),
      docType: !docType,
      docNumber: !docNumber.trim(),
      fileObj: !fileObj,
    };
    setErrors(newErrors);

    if (Object.values(newErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      const res = await uploadKyc({
        full_name: fullName,
        email,
        phone,
        document_type: docType,
        document_number: docNumber,
        document_image: fileObj!,
      });

      if (res.success) {
        // Option 1: Refresh immediately
        window.location.reload();

        // Option 2: Delay refresh by 1.5 seconds (Better UX if you use a Toast)
        // setTimeout(() => {
        //   window.location.reload();
        // }, 1500);
      }
      
    } catch (err) {
      console.error("KYC Upload Failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative z-10 max-w-4xl mb-14 mx-auto py-10 px-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white/3 backdrop-blur-2xl shadow-[0_32px_64px_-15px_rgba(0,0,0,0.6)] rounded-[3rem] p-8 md:p-14 border border-white/10 relative overflow-hidden"
      >
        {/* Form Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
            <Fingerprint className="text-[#C084FC] w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-black tracking-tight text-white">
              Identity Details
            </h2>
            <p className="text-[10px] text-gray-500 font-bold tracking-widest mt-0.5">
              Please provide details as per your government ID
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Full Name */}
          <div className="group">
            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
              Full Name (As per Aadhar)
            </label>
            <div className="relative">
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter full name"
                className={`w-full bg-white/5 border rounded-2xl pl-6 pr-14 py-4 text-white placeholder-gray-600 focus:bg-white/8 focus:border-[#A855F7]/50 outline-none transition-all duration-300 font-bold ${
                  errors.fullName ? "border-red-500/70 ring-2 ring-red-500/50" : "border-white/5"
                }`}
              />
              <BadgeCheck className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/10 group-focus-within:text-indigo-500/50 transition-colors" />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:bg-white/8 focus:border-[#A855F7]/50 outline-none transition-all duration-300 font-bold ${
                  errors.email ? "border-red-500/70 ring-2 ring-red-500/50" : "border-white/5"
                }`}
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="+91 00000 00000"
                onChange={(e) => {
                  const sanitized = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setPhone(sanitized);
                }}
                className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:bg-white/8 focus:border-[#A855F7]/50 outline-none transition-all duration-300 font-bold ${
                  errors.phone ? "border-red-500/70 ring-2 ring-red-500/50" : "border-white/5"
                }`}
              />
            </div>
          </div>

          {/* Document Type & Number */}
          <div className="grid md:grid-cols-2 gap-8 pt-8 border-t border-white/5">
            <div>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                Document Type
              </label>
              <div className="relative">
                <select
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white appearance-none focus:bg-white/8 focus:border-[#A855F7]/50 outline-none transition-all duration-300 font-bold cursor-pointer ${
                    errors.docType ? "border-red-500/70 ring-2 ring-red-500/50" : "border-white/5"
                  }`}
                >
                  <option value="" disabled hidden className="bg-[#3A2A5E]">
                    Select Document
                  </option>
                  {["aadhaar", "pan", "passport"].map((doc) => (
                    <option key={doc} value={doc.toLowerCase()} className="bg-[#3A2A5E]">
                      {doc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
              </div>
            </div>

            <div className={`transition-all duration-300 ${!docType ? "opacity-40 grayscale" : "opacity-100"}`}>
              <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
                {docType ? `${docType.toUpperCase()} Number` : "Document Number"}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={docNumber}
                  onChange={handleDocNumberChange}
                  disabled={!docType}
                  placeholder={
                    docType === "aadhaar"
                      ? "0000 0000 0000"
                      : docType === "pan"
                      ? "ABCDE1234F"
                      : docType === "passport"
                      ? "A1234567"
                      : "Select Document type first"
                  }
                  className={`w-full bg-white/5 border rounded-2xl px-6 py-4 text-white placeholder-gray-600 focus:bg-white/8 focus:border-[#A855F7]/50 outline-none transition-all duration-300 font-bold ${
                    errors.docNumber ? "border-red-500/70 ring-2 ring-red-500/50" : "border-white/5"
                  }`}
                />
                <FileText className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/10" />
              </div>
            </div>
          </div>

          {/* Upload Proof */}
          <div className="pt-2">
            <label className="block text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-3 ml-1">
              Upload Proof
            </label>
            <label
              htmlFor="kyc_upload"
              className={`flex items-center justify-center gap-3 w-full rounded-2xl border-2 border-dashed transition-all cursor-pointer group/upload overflow-hidden ${
                errors.fileObj
                  ? "border-red-500/70 ring-2 ring-red-500/50 bg-red-500/10 text-red-400 py-4"
                  : selectedFile
                  ? "bg-[#A855F7]/10 border-[#A855F7]/50 text-[#C084FC] py-1"
                  : "bg-white/2 border-white/10 text-gray-400   py-4"
              }`}
            >
              {selectedFile ? (
                <div className="flex items-center justify-between w-full px-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="h-4 w-4 text-[#C084FC] shrink-0" />
                    <span className="font-bold text-sm truncate uppercase tracking-tight">{selectedFile}</span>
                  </div>
                  <button onClick={removeFile} className="hover:bg-[#A855F7]/20 p-1.5 rounded-full transition-colors">
                    <X className="h-4 w-4 text-[#C084FC]" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5 transition-transform group-hover/upload:-translate-y-1" />
                  <span className="font-bold text-sm">Upload Photo</span>
                </>
              )}
              <input type="file" id="kyc_upload" className="hidden" onChange={onFileChange} />
            </label>
          </div>
        </div>

        {/* Footer & Submit */}
        <div className="mt-12">
          <div className="bg-[#A855F7]/5 border border-indigo-500/10 rounded-2xl p-4 mb-6 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C084FC] mt-0.5 shrink-0" />
            <p className="text-[10px] font-bold text-indigo-200/50 leading-relaxed  tracking-widest text-left">
              Your data is stored in ISO 27001 certified servers and will only
              be used for verification purposes.
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="group relative w-full bg-gradient-to-r from-[#A855F7] to-[#6D4FB0] text-white py-5 md:py-0 rounded-4xl font-black  tracking-[0.2em] cursor-pointer text-sm shadow-2xl shadow-indigo-900/40 hover:scale-[1.02] active:scale-95 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            Verify Identity
          </button>
        </div>
      </form>
    </div>
  );
};
