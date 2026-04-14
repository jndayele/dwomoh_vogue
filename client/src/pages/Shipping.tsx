import { motion } from "framer-motion";
import SEOHead from "@/components/SEOHead";
import { Truck, Zap, Globe, Clock } from "lucide-react";

const zones = [
  { zone: "Accra CBD", time: "Same day (order by 12pm)", standard: "Free / GH₵30", express: "N/A" },
  { zone: "Greater Accra", time: "1-2 business days", standard: "Free / GH₵30", express: "GH₵60" },
  { zone: "Other Regions", time: "3-5 business days", standard: "GH₵45", express: "GH₵75" },
  { zone: "International", time: "7-14 business days", standard: "Calculated at checkout", express: "Calculated at checkout" },
];

const shippingFaq = [
  { q: "When will my order be dispatched?", a: "Same or next business day after payment." },
  { q: "Can I change my address after ordering?", a: "Within 1 hour of placing the order. Contact us immediately." },
  { q: "What if my package is lost?", a: "Contact us and we'll open an investigation with the carrier." },
];

const Shipping = () => (
  <div className="section-padding py-16 min-h-[70vh]">
    <SEOHead title="Shipping Information | Dwomoh Vogue" description="Free delivery on orders over GH₵500. Same-day delivery in Accra. Nationwide and international shipping available." url="/shipping" />
    <div className="max-w-4xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, filter: "blur(10px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6 }}
        className="font-heading text-3xl md:text-4xl font-bold text-center mb-8"
      >
        Shipping Information
      </motion.h1>

      {/* Free delivery callout */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-3 p-5 rounded-xl bg-gold/10 border border-gold/20 mb-10">
        <Truck size={28} className="text-gold" />
        <p className="font-heading font-bold text-base">
          <span className="bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent">FREE</span> standard delivery on all orders over GH₵500!
        </p>
      </motion.div>

      {/* Zone table */}
      <h2 className="font-heading text-xl font-bold mb-4">Delivery Zones & Timeframes</h2>
      <div className="overflow-x-auto mb-10">
        <table className="w-full text-sm font-body">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-heading font-bold">Zone</th>
              <th className="text-left py-3 px-4 font-heading font-bold">Estimated Time</th>
              <th className="text-left py-3 px-4 font-heading font-bold">Standard Cost</th>
              <th className="text-left py-3 px-4 font-heading font-bold">Express Cost</th>
            </tr>
          </thead>
          <tbody>
            {zones.map((z, i) => (
              <motion.tr
                key={z.zone}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="border-b border-border/50 hover:bg-gold/5 transition-colors"
              >
                <td className="py-3 px-4 font-medium">{z.zone}</td>
                <td className="py-3 px-4 text-muted-foreground">{z.time}</td>
                <td className="py-3 px-4 text-muted-foreground">{z.standard}</td>
                <td className="py-3 px-4 text-muted-foreground">{z.express}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 rounded-xl border border-border bg-card">
          <Clock size={24} className="text-gold mb-3" />
          <h3 className="font-heading font-bold text-sm mb-2">Same-Day Delivery in Accra</h3>
          <ul className="space-y-1.5 text-xs text-muted-foreground font-body">
            <li>Available within Accra CBD only.</li>
            <li>Orders must be placed before 12:00 PM.</li>
            <li>Available Monday to Saturday.</li>
            <li>GH₵30 (or free on orders over GH₵500).</li>
          </ul>
        </div>
        <div className="p-6 rounded-xl border border-border bg-card">
          <Zap size={24} className="text-gold mb-3" />
          <h3 className="font-heading font-bold text-sm mb-2">Express Delivery</h3>
          <ul className="space-y-1.5 text-xs text-muted-foreground font-body">
            <li>Available for Greater Accra and Other Regions.</li>
            <li>1-2 business days for Greater Accra.</li>
            <li>2-3 days for Other Regions.</li>
            <li>Additional charge: GH₵30 above standard rate.</li>
          </ul>
        </div>
        <div className="p-6 rounded-xl border border-border bg-card">
          <Globe size={24} className="text-gold mb-3" />
          <h3 className="font-heading font-bold text-sm mb-2">International Shipping</h3>
          <ul className="space-y-1.5 text-xs text-muted-foreground font-body">
            <li>We ship to UK, USA, Canada, Germany, France, Netherlands, and all African countries.</li>
            <li>Rates calculated at checkout.</li>
            <li>7-14 business days transit time.</li>
            <li>Import duties are the customer's responsibility.</li>
          </ul>
        </div>
      </div>

      {/* FAQ */}
      <h2 className="font-heading text-xl font-bold mb-4">Shipping FAQ</h2>
      <div className="space-y-4">
        {shippingFaq.map((faq) => (
          <div key={faq.q} className="p-4 rounded-xl border border-border bg-card">
            <p className="text-sm font-medium font-body mb-1">{faq.q}</p>
            <p className="text-sm text-muted-foreground font-body">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Shipping;
