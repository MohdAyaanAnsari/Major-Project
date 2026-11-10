import { Separator } from "@/components/ui/separator";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#2f2360] text-gray-300 mt-8 md:block hidden">
      {/* Inner container */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Logo / About Section */}
          <div>
            <h2 className="text-xl font-bold text-white mb-3">Jar</h2>
            <p className="text-sm text-gray-400">
              Start your journey toward financial freedom by saving in 24K gold.
              Easy, secure, and rewarding.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Rewards
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Learn
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-purple-400 transition">
                  Security
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-purple-400 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-purple-400 transition">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-purple-400 transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-purple-400 transition">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <Separator className="my-6 bg-gray-700" />

        <div className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Jar. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
