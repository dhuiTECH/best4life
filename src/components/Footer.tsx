import Image from "next/image"; // <--- ADDED THIS IMPORT
import Link from 'next/link';
import { Phone, Mail } from "lucide-react";
import logo from "../assets/Best4Life_logo.png"; // <--- CHANGED PATH
import type { Route } from "next";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Communities", path: "/communities" },
  { name: "Contact", path: "/contact" }
];

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Image src={logo} alt="Best4Life" className="h-20 w-auto brightness-0 invert" />
            <p className="text-white/70 text-sm leading-relaxed">
              Experience your best life in a community designed for active, engaged, and independent senior living.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.path}>
                  <Link href={link.path as Route} className="text-white/70 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

            {/* Communities */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-4">Our Communities</h3>
              <ul className="space-y-2">
                <li>
                  <Link href={"/communities/haven-evergreen" as Route} className="text-white/70 hover:text-white transition-colors text-sm">
                    King's Landing at Barry's Bay
                  </Link>
                </li>
                <li className="text-white/50 text-sm italic">More communities coming soon</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-serif text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm">
                  
                  
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                  <a href="tel:5035551234" className="text-white/70 hover:text-white transition-colors">
                    (604) 529 6259
                  </a>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                  <a href="mailto:info@best4life.com" className="text-white/70 hover:text-white transition-colors">
                    info@best4life.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
            <p>&copy; {new Date().getFullYear()} Best4Life. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href={"/privacy" as Route} className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href={"/terms" as Route} className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
  );
};
export default Footer;