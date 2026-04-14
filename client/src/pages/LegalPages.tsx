import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import SEOHead from "@/components/SEOHead";

interface LegalSection {
  id: string;
  title: string;
  content: string;
}

const privacySections: LegalSection[] = [
  { id: "info-collect", title: "1. Information We Collect", content: "We collect various types of information to provide better services to all our users. This includes personal information you provide directly (such as your name, email address, shipping address, and payment details), information collected automatically (such as your IP address, browser type, and browsing behaviour), and information from third-party sources (such as social media platforms when you choose to connect your accounts). We collect this information when you create an account, place an order, subscribe to our newsletter, contact our support team, or interact with our website in any way." },
  { id: "how-use", title: "2. How We Use Your Information", content: "Your information helps us to improve our services and enhance your experience. We use your personal data to process and fulfil your orders, communicate with you about your purchases, send promotional materials (with your consent), personalise your shopping experience, improve our website and services, prevent fraud and ensure security, and comply with legal obligations. We will never sell your personal information to third parties." },
  { id: "cookies", title: "3. Cookies and Tracking", content: "We use cookies to track user activity and preferences on our website. Cookies help us remember your preferences, understand how you use our site, and deliver relevant advertising. You can manage your cookie preferences through your browser settings or our cookie consent tool. For more details, please refer to our Cookie Policy." },
  { id: "third-party", title: "4. Third-Party Services", content: "We may employ third-party companies to facilitate our services. These include payment processors (such as MTN Mobile Money, Vodafone Cash, and card payment providers), shipping partners, analytics providers (such as Google Analytics), and marketing platforms. These third parties have access to your personal information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose." },
  { id: "security", title: "5. Data Security", content: "We take reasonable measures to protect your information from unauthorised access, alteration, disclosure, or destruction. This includes using SSL/TLS encryption for all data transmission, secure storage of personal data, regular security audits, and employee training on data protection. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security." },
  { id: "rights", title: "6. Your Rights", content: "You have the right to access, correct, or delete your personal information at any time. You may also request a copy of the data we hold about you, object to processing of your data, withdraw consent for marketing communications, and lodge a complaint with a data protection authority. To exercise any of these rights, please contact us at privacy@dwomohvogue.com." },
  { id: "contact", title: "7. Contact Us", content: "For any inquiries about our privacy practices, please reach out to our Data Protection Officer at privacy@dwomohvogue.com or write to us at: Dwomoh Vogue, 14 Ring Road Central, Accra, Ghana." },
];

const termsSections: LegalSection[] = [
  { id: "acceptance", title: "1. Acceptance of Terms", content: "By accessing and using the Dwomoh Vogue website (dwomohvogue.com), you agree to comply with and be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our website. We reserve the right to update these terms at any time, and your continued use of the site constitutes acceptance of any changes." },
  { id: "use", title: "2. Use of the Website", content: "You are responsible for your use of the website and any content you post or submit. You agree not to use the website for any unlawful purpose, to impersonate any person or entity, to interfere with the website's operation, to attempt to gain unauthorised access, or to collect personal information about other users. We reserve the right to terminate your access if you violate these terms." },
  { id: "products", title: "3. Products and Pricing", content: "All prices are listed in Ghana Cedis (GH₵) and are subject to change without notice. We make every effort to display accurate product descriptions and images, but we do not warrant that descriptions, colours, or other content is accurate, complete, or error-free. Prices do not include shipping costs or applicable taxes, which will be calculated at checkout." },
  { id: "orders", title: "4. Orders and Payment", content: "Payment must be made at the time of order placement. We accept Visa, Mastercard, MTN Mobile Money, Vodafone Cash, PayPal, and Apple Pay / Google Pay. All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order for any reason, including suspected fraud." },
  { id: "shipping", title: "5. Shipping and Delivery", content: "We aim to deliver your orders within the specified time frame for your delivery zone. Delivery estimates are not guaranteed and may be affected by factors beyond our control. Risk of loss transfers to you upon delivery. For full details, please refer to our Shipping Information page." },
  { id: "returns", title: "6. Returns and Refunds", content: "Our return policy allows for returns within 30 days of delivery for unworn shoes in their original packaging. Sale items marked as Final Sale are not eligible for return. Refunds are processed within 5-7 business days after we receive the returned item. For full details, please refer to our Returns & Refunds page." },
  { id: "ip", title: "7. Intellectual Property", content: "All content on the website — including text, graphics, logos, images, and software — is the property of Dwomoh Vogue and is protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works from any content without our prior written consent." },
  { id: "liability", title: "8. Limitation of Liability", content: "We are not liable for any indirect, incidental, special, or consequential damages arising from your use of the website or purchase of our products. Our total liability shall not exceed the amount paid by you for the specific product giving rise to the claim. This limitation applies to the fullest extent permitted by applicable law." },
];

const cookieSections: LegalSection[] = [
  { id: "what", title: "1. What Are Cookies", content: "Cookies are small text files that are stored on your device when you visit a website. They help enhance your browsing experience by remembering your preferences and providing personalised content. Cookies can be 'session' cookies (deleted when you close your browser) or 'persistent' cookies (remaining on your device for a set period)." },
  { id: "types", title: "2. Types of Cookies We Use", content: "We use several types of cookies on our website:\n\nEssential cookies: These cookies are necessary for the website to function properly. They enable basic features such as page navigation, access to secure areas, and shopping cart functionality. The website cannot function properly without these cookies.\n\nAnalytics cookies: We use analytics cookies, such as Google Analytics and PostHog, to collect information about how visitors use our site. This helps us improve our website's performance and user experience.\n\nMarketing cookies: Marketing cookies are used for retargeting and social media purposes. They help us deliver relevant advertisements to users based on their browsing behaviour." },
  { id: "control", title: "3. How to Control Cookies", content: "You can control and manage cookies through your browser settings. Most browsers allow you to refuse cookies or alert you when cookies are being sent. However, disabling cookies may affect your experience on our site, particularly features like the shopping cart and user login." },
  { id: "contact", title: "4. Contact Us", content: "If you have any questions about our cookie policy, please feel free to contact us at privacy@dwomohvogue.com. We are here to help you with any inquiries you may have." },
];

const cookieTable = [
  { name: "session_id", purpose: "Maintains user session", expiry: "Session" },
  { name: "_ga", purpose: "Google Analytics tracking", expiry: "2 years" },
  { name: "_fbp", purpose: "Facebook marketing", expiry: "3 months" },
  { name: "cookie_notice", purpose: "Remembers cookie consent", expiry: "1 year" },
  { name: "_pk_id", purpose: "PostHog analytics", expiry: "1 year" },
];

interface LegalPageProps {
  title: string;
  sections: LegalSection[];
  showCookieTable?: boolean;
}

const LegalPageContent = ({ title, sections, showCookieTable }: LegalPageProps) => {
  const [activeSection, setActiveSection] = useState(sections[0]?.id || "");
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold mb-2"
        >
          {title}
        </motion.h1>
        <p className="text-sm text-muted-foreground font-body mb-10">Last updated: 1 June 2025</p>

        <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-10">
          {/* TOC */}
          <nav className="hidden lg:block sticky top-28 self-start space-y-1" style={{ maxHeight: "calc(100vh - 140px)", overflowY: "auto" }}>
            {sections.map((s) => (
              <motion.button
                key={s.id}
                whileHover={{ x: 4 }}
                onClick={() => scrollTo(s.id)}
                className={`block text-left text-sm font-body py-1.5 transition-colors w-full ${
                  activeSection === s.id ? "text-gold font-medium" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s.title}
              </motion.button>
            ))}
          </nav>

          {/* Content */}
          <div className="space-y-10">
            {sections.map((s) => (
              <div
                key={s.id}
                id={s.id}
                ref={(el) => { sectionRefs.current[s.id] = el; }}
              >
                <motion.h2
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, filter: "blur(0px)" }}
                  viewport={{ once: true }}
                  className="font-heading text-xl font-bold mb-3"
                >
                  {s.title}
                </motion.h2>
                <div className="text-sm text-muted-foreground font-body leading-relaxed whitespace-pre-line">
                  {s.content}
                </div>
              </div>
            ))}

            {showCookieTable && (
              <div>
                <h2 className="font-heading text-xl font-bold mb-3">Cookie Reference Table</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm font-body">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 font-heading font-bold">Cookie Name</th>
                        <th className="text-left py-2 px-3 font-heading font-bold">Purpose</th>
                        <th className="text-left py-2 px-3 font-heading font-bold">Expiry</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cookieTable.map((c) => (
                        <tr key={c.name} className="border-b border-border/50">
                          <td className="py-2 px-3 font-mono text-xs">{c.name}</td>
                          <td className="py-2 px-3 text-muted-foreground">{c.purpose}</td>
                          <td className="py-2 px-3 text-muted-foreground">{c.expiry}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicy = () => <><SEOHead title="Privacy Policy | Dwomoh Vogue" description="Read the Dwomoh Vogue privacy policy." url="/privacy-policy" noindex /><LegalPageContent title="Privacy Policy" sections={privacySections} /></>;
export const TermsOfService = () => <><SEOHead title="Terms of Service | Dwomoh Vogue" description="Read the Dwomoh Vogue terms of service." url="/terms-of-service" noindex /><LegalPageContent title="Terms of Service" sections={termsSections} /></>;
export const CookiePolicy = () => <><SEOHead title="Cookie Policy | Dwomoh Vogue" description="Learn how Dwomoh Vogue uses cookies." url="/cookie-policy" noindex /><LegalPageContent title="Cookie Policy" sections={cookieSections} showCookieTable /></>;
