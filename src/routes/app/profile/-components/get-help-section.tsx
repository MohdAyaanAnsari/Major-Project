// import { useNavigate } from "@tanstack/react-router";
import {
  HelpCircle,
  // MessageCircle,
  FileText,
  ShieldCheck,
  Phone,
  ChevronRight,
  LucideIcon,
} from "lucide-react";

// Simplified interface: trigger is optional
interface HelpItem {
  icon: LucideIcon;
  label: string;
  action:()=> void;
}

export const GetHelpSection = () => {
  
  // const navigate = useNavigate();

  const helpItems: HelpItem[] = [
    {
      icon: HelpCircle, label: "FAQs",
      action: ()=> window.open("https://toobux.com/faq", "_blank")
    },
    // { icon: MessageCircle, label: "Contact Us", action:()=> navigate({to: "/app/forms/contact-us"}) },
    {
      icon: FileText, label: "Terms & Conditions",
      action: function (): void {
        throw new Error("Function not implemented.");
      }
    },
    {
      icon: ShieldCheck, label: "Privacy Policy",
      action: function (): void {
        throw new Error("Function not implemented.");
      }
    },
    {
      icon: Phone, label: "Support Hotline",
      action: ()=> window.open("https://toobux.com/support", "_blank")
    },
  ];

  return (
    <>
      {/* Mobile View */}
      <div className="flex flex-col gap-4 p-2 max-h-full md:hidden">
        <h2 className="text-white text-sm font-extrabold tracking-wide mb-1 px-2">
          Get Help
        </h2>
        <ul className="flex flex-col gap-1">
          {helpItems.map(({ icon: Icon, label, action }, i) => (
            <li
              key={i}
              onClick={action}
              className="flex items-center gap-3 p-2 rounded-xl transition-colors cursor-pointer active:bg-white/10 border border-transparent active:border-white/5"
            >
              <Icon className="w-5 h-5 text-white/40" />
              <span className="text-white/90 text-sm font-medium">{label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Desktop View */}
      {/* Increased bg-black opacity and shadow for deeper depth */}
      <div className="hidden md:block backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative top-8">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#C084FC]" />
          Get Help
        </h3>
        <ul className="flex flex-col gap-2">
          {helpItems.map(({ icon: Icon, label, action }, i) => (
            <li
              key={i}
              onClick={action}
              className="flex items-center justify-between gap-3 p-3 rounded-xl  border border-white/5 hover:bg-white/5 hover:border-white/20 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-white/50 group-hover:text-[#C084FC] transition-colors" />
                <span className="text-white/70 group-hover:text-white text-sm font-medium">{label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};