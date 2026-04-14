import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const SaleBanner = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000);
    const tick = () => {
      const diff = target.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  const digits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <section className="bg-primary py-16">
      <div className="section-padding text-center space-y-8">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-heading text-2xl md:text-4xl font-bold gold-gradient-text"
        >
          UP TO 40% OFF — GHANA MADE BIRKENS, CROSSCROSS & MORE
        </motion.h2>

        <div className="flex justify-center gap-4 md:gap-6">
          <span className="text-primary-foreground/60 text-sm font-body self-center">Ends in:</span>
          {digits.map((d, i) => (
            <div key={d.label} className="flex items-center gap-2 md:gap-4">
              <div className="text-center">
                <motion.div
                  key={d.value}
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-3xl md:text-5xl font-bold text-gold font-body tabular-nums"
                >
                  {String(d.value).padStart(2, "0")}
                </motion.div>
                <span className="text-xs text-primary-foreground/40 font-body uppercase">{d.label}</span>
              </div>
              {i < digits.length - 1 && (
                <span className="text-2xl text-primary-foreground/20 font-bold self-start mt-1">:</span>
              )}
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link to="/shop/sale" className="moving-border px-8 py-3 text-sm font-medium text-primary-foreground border border-primary-foreground/20 rounded-pill hover:bg-primary-foreground/10 transition-colors inline-block">
            Shop the Sale
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default SaleBanner;
