import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MessageCircle, MapPin, CheckCircle2, Send, Instagram, Facebook, Twitter } from "lucide-react";
import { toast } from "sonner";

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.39a8.16 8.16 0 004.77 1.53V7.48a4.85 4.85 0 01-1.01-.79z" />
  </svg>
);

const contactCards = [
  { icon: Mail, label: "Email Us", value: "hello@dwomohvogue.com", href: "mailto:hello@dwomohvogue.com" },
  { icon: Phone, label: "Call Us", value: "+233 24 000 0000", href: "tel:+233240000000" },
  { icon: MessageCircle, label: "WhatsApp", value: "+233 24 000 0000", href: "https://wa.me/233240000000" },
  { icon: MapPin, label: "Visit Us", value: "14 Ring Road Central, Accra, Ghana", href: "https://maps.google.com" },
];

const subjects = ["General Inquiry", "Order Issue", "Return Request", "Product Question", "Partnership", "Other"];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", subject: "General Inquiry", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.message.length < 20) {
      toast.error("Message must be at least 20 characters.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <SEOHead title="Contact Us | Dwomoh Vogue" description="Get in touch with the Dwomoh Vogue team. We respond within 24 hours." url="/contact" />
      <div className="max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-2"
        >
          Get in Touch
        </motion.h1>
        <p className="text-center text-muted-foreground font-body mb-12">We'd love to hear from you.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="text-sm font-medium font-body block mb-1.5">Full Name *</label>
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-sm font-medium font-body block mb-1.5">Email Address *</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold" />
                  </div>
                  <div>
                    <label className="text-sm font-medium font-body block mb-1.5">Subject</label>
                    <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold">
                      {subjects.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium font-body block mb-1.5">Message * <span className="text-muted-foreground">(min 20 characters)</span></label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold resize-none" />
                  </div>
                  <button type="submit" disabled={loading} className="w-full shimmer-button py-3 text-sm font-bold rounded-pill flex items-center justify-center gap-2">
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-5 h-5 border-2 border-gold-foreground border-t-transparent rounded-full" />
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
                    <CheckCircle2 size={64} className="mx-auto text-gold mb-4" />
                  </motion.div>
                  <h2 className="font-heading text-2xl font-bold mb-2">Message sent successfully!</h2>
                  <p className="text-muted-foreground font-body mb-6">We'll get back to you within 24 hours.</p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "General Inquiry", message: "" }); }} className="text-gold font-medium text-sm hover:underline">
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Info */}
          <div className="space-y-6">
            <h2 className="font-heading text-xl font-bold">Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactCards.map((card, i) => (
                <motion.a
                  key={card.label}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-xl border border-border bg-card hover:border-gold/40 hover:shadow-md transition-all block"
                >
                  <card.icon size={24} className="text-gold mb-2" />
                  <p className="text-sm font-medium font-body">{card.label}</p>
                  <p className="text-xs text-muted-foreground font-body mt-1">{card.value}</p>
                </motion.a>
              ))}
            </div>

            {/* Map placeholder */}
            <motion.div
              whileInView={{ scale: [0.96, 1] }}
              transition={{ duration: 0.5 }}
              className="rounded-xl border border-border bg-muted h-48 flex flex-col items-center justify-center"
            >
              <MapPin size={32} className="text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground font-body">Interactive map coming soon</p>
            </motion.div>

            {/* Hours */}
            <div>
              <h3 className="font-heading font-bold text-sm mb-3">Business Hours</h3>
              <div className="space-y-1.5 text-sm text-muted-foreground font-body">
                <p>Monday – Friday: 8:00 AM – 6:00 PM</p>
                <p>Saturday: 9:00 AM – 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {[Instagram, TikTokIcon, Facebook, Twitter].map((Icon, i) => (
                <motion.a key={i} href="#" whileHover={{ scale: 1.15, rotate: 5 }} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:border-gold hover:text-gold transition-colors">
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
