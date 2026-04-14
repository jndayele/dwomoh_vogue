import { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { toast } from "sonner";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Thanks for subscribing! Stay tuned for updates.");
    setEmail("");
  };

  return (
    <section className="py-16">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 md:py-16 text-center"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, hsl(var(--gold)) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--gold)) 0%, transparent 50%)" }} />
          </div>

          <div className="relative z-10 mx-auto max-w-lg">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="mx-auto mb-4 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center"
            >
              <Mail size={20} className="text-gold" />
            </motion.div>

            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-2">
              Stay in the Loop
            </h3>
            <p className="text-primary-foreground/70 font-body text-sm mb-6">
              Be the first to know about new arrivals, exclusive deals, and style tips.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mx-auto max-w-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 rounded-pill border border-primary-foreground/20 bg-primary-foreground/10 px-5 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 font-body focus:outline-none focus:ring-2 focus:ring-gold"
              />
              <button
                type="submit"
                className="shimmer-button px-6 py-3 text-sm font-bold font-body tracking-wide shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
