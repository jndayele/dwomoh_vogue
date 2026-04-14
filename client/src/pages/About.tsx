import { useRef } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, useInView } from "framer-motion";
import { Heart, Globe, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  { icon: Heart, title: "Craftsmanship", desc: "Every pair is handcrafted by skilled Ghanaian artisans using locally sourced materials." },
  { icon: Globe, title: "Heritage", desc: "We celebrate and preserve the rich tradition of Ghanaian footwear in every design." },
  { icon: Users, title: "Community", desc: "Every purchase supports local artisans and contributes to Ghanaian craftsmanship." },
];

const stats = [
  { value: 5000, suffix: "+", label: "Happy Customers" },
  { value: 200, suffix: "+", label: "Unique Styles" },
  { value: 7, suffix: "", label: "Years of Craftsmanship" },
  { value: 100, suffix: "%", label: "Ghana Made" },
];

const team = [
  { name: "Kwame Dwomoh", role: "Founder & CEO", bio: "The vision behind Dwomoh Vogue since 2018." },
  { name: "Abena Mensah", role: "Head of Design", bio: "Bringing Ghanaian heritage into every sole." },
  { name: "Kofi Acheampong", role: "Master Cobbler", bio: "25 years of craft, every stitch by hand." },
  { name: "Efua Boateng", role: "Head of Customer Delight", bio: "Making sure every step of your journey is smooth." },
];

const pressLogos = ["GhanaWeb", "Pulse Ghana", "Joy FM", "B&FT Online", "Graphic Online", "Citi FM"];

const CountUpNumber = ({ value, suffix }: { value: number; suffix: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref} className="font-heading text-4xl md:text-5xl font-bold text-gold">
      {isInView ? <AnimatedNumber value={value} /> : "0"}{suffix}
    </span>
  );
};

const AnimatedNumber = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value]);

  return <span ref={ref}>{display.toLocaleString()}</span>;
};

import { useState, useEffect } from "react";

const storyHeadline = "Crafted with pride, worn with purpose.";

const About = () => {
  const [hoveredTeam, setHoveredTeam] = useState<number | null>(null);

  return (
    <div className="min-h-[70vh]">
      <SEOHead title="About Us | Dwomoh Vogue" description="Dwomoh Vogue — born in Ghana, made for the world. Learn our story, our values, and the artisans behind every pair." url="/about" />
      {/* Hero */}
      <div className="relative bg-primary text-primary-foreground py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold/30 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-gold/20 blur-[100px]" />
        </div>
        <div className="section-padding relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.8 }}
            className="font-heading text-4xl md:text-6xl font-bold mb-4"
          >
            Born in Ghana,<br />Made for the World
          </motion.h1>
          <p className="text-primary-foreground/70 font-body max-w-xl mx-auto">
            Dwomoh Vogue is Ghana's premier footwear brand, crafting shoes that celebrate African culture, craftsmanship, and modern style.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="section-padding py-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6">Our Story</h2>
            {/* Word-by-word reveal headline */}
            <p className="mb-6">
              {storyHeadline.split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.5 }}
                  className="font-heading text-xl md:text-2xl font-bold text-gold inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </p>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>In 2018, Kwame Dwomoh set out with a simple belief: that Ghanaian footwear could be both stylish and culturally significant. With a passion for design and a commitment to quality, he began crafting shoes that reflect the rich heritage of Ghana.</p>
              <p>Each pair of shoes is made with care, using traditional techniques combined with modern aesthetics. The brand aims to empower local artisans and promote sustainable practices in the fashion industry.</p>
              <p>Today, Dwomoh Vogue stands as a testament to the beauty of African craftsmanship, offering a unique blend of tradition and contemporary style that resonates with customers around the world.</p>
            </div>
          </div>
          <motion.div
            whileInView={{ scale: [0.96, 1] }}
            viewport={{ once: true }}
            className="aspect-[4/5] rounded-2xl overflow-hidden bg-muted"
          >
            <img src="https://picsum.photos/seed/aboutdv/800/1000" alt="Our workshop" className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </div>

      {/* Values */}
      <div className="section-padding py-20 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            className="font-heading text-2xl md:text-3xl font-bold mb-10"
          >
            What We Stand For
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, type: "spring" }}
                whileHover={{ y: -6 }}
                className="p-6 rounded-xl border border-border bg-card text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <motion.div whileHover={{ rotate: 10, scale: 1.1 }} className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon size={24} className="text-gold" />
                </motion.div>
                <h3 className="font-heading font-bold text-base mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground font-body">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-primary text-primary-foreground py-20">
        <div className="section-padding max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <CountUpNumber value={s.value} suffix={s.suffix} />
              <p className="text-sm text-primary-foreground/60 font-body mt-2">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="section-padding py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            className="font-heading text-2xl md:text-3xl font-bold mb-10"
          >
            Meet the Team
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((t, i) => (
              <motion.div
                key={t.name}
                onMouseEnter={() => setHoveredTeam(i)}
                onMouseLeave={() => setHoveredTeam(null)}
                className={`transition-all duration-300 ${hoveredTeam !== null && hoveredTeam !== i ? "opacity-40 blur-[1px] scale-95" : ""}`}
              >
                <div className="aspect-square rounded-xl overflow-hidden bg-muted mb-3">
                  <img src={`https://picsum.photos/seed/team${i}/400/400`} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <p className="font-heading font-bold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground font-body">{t.role}</p>
                <p className="text-xs text-muted-foreground/70 font-body mt-1">{t.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Press */}
      <div className="section-padding py-16 bg-muted/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-lg font-bold mb-8 text-muted-foreground">As Seen In</h2>
          <div className="overflow-hidden relative">
            <motion.div
              animate={{ x: [0, -600] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              className="flex gap-12 items-center whitespace-nowrap"
            >
              {[...pressLogos, ...pressLogos].map((logo, i) => (
                <span key={i} className="text-lg font-heading font-bold text-muted-foreground/40 px-4">{logo}</span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="section-padding py-20 text-center">
        <h2 className="font-heading text-2xl md:text-3xl font-bold mb-6">Ready to Walk Easy?</h2>
        <Link to="/shop" className="shimmer-button px-10 py-4 text-base font-bold rounded-pill inline-flex items-center gap-2">
          Shop the Collection <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
};

export default About;
