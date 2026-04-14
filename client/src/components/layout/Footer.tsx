import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import logo from "@/assets/logo.jpg";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.39a8.16 8.16 0 004.77 1.53V7.48a4.85 4.85 0 01-1.01-.79z" />
  </svg>
);

const footerLinks: Record<string, { label: string; to?: string; action?: () => void }[]> = {
  Shop: [
    { label: "Men", to: "/shop/men" },
    { label: "Women", to: "/shop/women" },
    { label: "Kids", to: "/shop/kids" },
    { label: "Sale", to: "/shop/sale" },
    { label: "New Arrivals", to: "/shop/new-arrivals" },
    { label: "Best Sellers", to: "/shop/best-sellers" },
  ],
  Help: [
    { label: "FAQ", to: "/faq" },
    { label: "Returns & Refunds", to: "/returns" },
    { label: "Shipping Info", to: "/shipping" },
    { label: "Track Order", to: "/track-order" },
    { label: "Contact Us", to: "/contact" },
  ],
  Company: [
    { label: "About Us", to: "/about" },
    { label: "Blog", to: "/blog" },
    { label: "Style Guide", to: "/blog" },
  ],
};

const payments = ["Visa", "Mastercard", "MTN MoMo", "Vodafone Cash", "PayPal", "Apple Pay"];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleCareers = () => toast("We're hiring! Email careers@dwomohvogue.com");
  const handlePress = () => toast("Press enquiries: press@dwomohvogue.com");

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-padding py-16">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block">
              <img src={logo} alt="Dwomoh Vogue" className="h-12 w-auto" />
            </Link>
            <p className="text-primary-foreground/60 text-sm mt-2 font-body">Walk Easy, Feel Good</p>
            <div className="flex gap-3 mt-4">
              {[Instagram, TikTokIcon, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  className="w-9 h-9 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-bold text-sm mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to}>
                        <motion.span whileHover={{ x: 4 }} className="text-sm text-primary-foreground/60 hover:text-gold transition-colors font-body inline-block">
                          {link.label}
                        </motion.span>
                      </Link>
                    ) : (
                      <motion.button whileHover={{ x: 4 }} onClick={link.action} className="text-sm text-primary-foreground/60 hover:text-gold transition-colors font-body">
                        {link.label}
                      </motion.button>
                    )}
                  </li>
                ))}
                {title === "Company" && (
                  <>
                    <li>
                      <motion.button whileHover={{ x: 4 }} onClick={handleCareers} className="text-sm text-primary-foreground/60 hover:text-gold transition-colors font-body">
                        Careers
                      </motion.button>
                    </li>
                    <li>
                      <motion.button whileHover={{ x: 4 }} onClick={handlePress} className="text-sm text-primary-foreground/60 hover:text-gold transition-colors font-body">
                        Press
                      </motion.button>
                    </li>
                  </>
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-primary-foreground/10 pt-8 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-primary-foreground/70 font-body">
              Stay in the loop — get early access to drops & deals
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="px-4 py-2 rounded-pill bg-primary-foreground/10 border border-primary-foreground/20 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-gold font-body"
              />
              <button className="shimmer-button px-6 py-2 text-sm font-medium">Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50 font-body flex flex-wrap items-center gap-1">
            © 2025 Dwomoh Vogue |
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link> |
            <Link to="/terms-of-service" className="hover:text-gold transition-colors">Terms</Link> |
            <Link to="/cookie-policy" className="hover:text-gold transition-colors">Cookie Policy</Link> |
            Made in Ghana 🇬🇭
          </p>
          <div className="flex gap-2 flex-wrap justify-center">
            {payments.map((p) => (
              <span key={p} className="px-3 py-1 rounded-pill bg-primary-foreground/10 text-xs text-primary-foreground/60 font-body">
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
