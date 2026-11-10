import { Landmark, Smartphone, User, Hash, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface GlassInputProps {
  label: string;
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  type?: string;
}

const GlassInput = ({ label, icon, placeholder, value, onChange, type = "text" }: GlassInputProps) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C084FC] ml-1">{label}</label>
    <div className="relative group">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors">
        {icon}
      </div>
      <input 
        type={type}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all placeholder:text-gray-700 text-white"
      />
    </div>
  </div>
);

export const BankDetailForm = ({ data, setData }: { data: any, setData: any }) => (
  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
    <GlassInput label="Account Holder Name" icon={<User size={18}/>} placeholder="JOHN DOE" value={data.account_holder_name} onChange={(val) => setData({...data, account_holder_name: val})} />
    <GlassInput label="Account Number" icon={<Hash size={18}/>} placeholder="0000 0000 0000" type="number" value={data.account_number} onChange={(val) => setData({...data, account_number: val})} />
    <div className="grid grid-cols-2 gap-4">
        <GlassInput label="IFSC Code" icon={<Landmark size={18}/>} placeholder="SBIN000123" value={data.ifsc_code} onChange={(val) => setData({...data, ifsc_code: val})} />
        <GlassInput label="Bank Name" icon={<ShieldCheck size={18}/>} placeholder="STATE BANK" value={data.bank_name} onChange={(val) => setData({...data, bank_name: val})} />
    </div>
  </motion.div>
);

export const UpiDetailForm = ({ data, setData }: { data: any, setData: any }) => (
  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
    <GlassInput label="UPI ID" icon={<Smartphone size={18}/>} placeholder="username@upi" value={data.upi_id} onChange={(val) => setData({...data, upi_id: val})} />
    <GlassInput label="Verify Name" icon={<User size={18}/>} placeholder="JOHN DOE" value={data.account_holder_name} onChange={(val) => setData({...data, account_holder_name: val})} />
  </motion.div>
);