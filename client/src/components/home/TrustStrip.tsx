import { motion } from "framer-motion";
import { Truck, ShieldCheck, RefreshCw, Award } from "lucide-react";

const trustItems = [
  { icon: Truck, label: "Free Shipping", desc: "On orders over GH₵500" },
  { icon: ShieldCheck, label: "Authentic Products", desc: "100% genuine guaranteed" },
  { icon: RefreshCw, label: "Easy Returns", desc: "30-day return policy" },
  { icon: Award, label: "Made in Ghana", desc: "Supporting local craftsmen" },
];

const TrustStrip = () => {
  return (
    <section className="py-12 bg-muted">
      <div className="section-padding">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-3"
            >
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center"
              >
                <item.icon size={22} className="text-gold" />
              </motion.div>
              <div>
                <p className="font-body font-bold text-sm">{item.label}</p>
                <p className="font-body text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
