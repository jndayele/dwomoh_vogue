import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const rotatingWords = ["For Men", "For Ladies", "For Children", "For Fashion Lovers"];

const WordRotate = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setIndex((p) => (p + 1) % words.length), 2500);
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <span className="relative inline-block min-w-[160px]">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-gold font-medium"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const Hero = () => {
  const { isLoggedIn, firstName, user } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const headlineWords = "Walk Easy, Feel Good".split(" ");

  return (
    <section ref={heroRef} className="relative min-h-screen bg-primary overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <div className="absolute w-[600px] h-[600px] rounded-full bg-gold/10 blur-[120px] top-1/4 left-1/4 pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-primary-foreground/5 blur-[100px] top-[15%] right-1/4 pointer-events-none" />
      </div>

      <div className="relative z-10 section-padding w-full py-20">
        {isLoggedIn && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 px-4 py-3 rounded-lg border-l-4 border-gold"
            style={{ background: "rgba(201,168,76,0.1)" }}
          >
            <p className="text-primary-foreground/80 text-sm font-body">
              Welcome back, {firstName}! 👋 You have {user?.points} loyalty points.
            </p>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-3 space-y-6">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gold text-base md:text-lg tracking-[0.2em] uppercase font-heading font-bold block"
            >
              DWOMOH VOGUE
            </motion.span>

            <h1 className="font-heading font-bold text-primary-foreground" style={{ fontSize: "clamp(48px, 7vw, 96px)", lineHeight: 1.1 }}>
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
                  className="inline-block mr-[0.3em]"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-primary-foreground/60 text-base md:text-lg font-body max-w-md"
            >
              Discover Ghana's finest footwear — crafted for every step of your journey.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="font-body text-sm text-primary-foreground/60"
            >
              Designed <WordRotate words={rotatingWords} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 }}
              className="flex gap-4 pt-2"
            >
              <Link to="/shop" className="shimmer-button px-8 py-3 text-sm font-bold inline-block">Shop Now</Link>
              <Link to="/shop/new-arrivals" className="moving-border px-8 py-3 text-sm font-medium text-primary-foreground border border-primary-foreground/20 rounded-pill hover:bg-primary-foreground/10 transition-colors inline-block">
                Explore Collection
              </Link>
            </motion.div>
          </div>

          <motion.div className="lg:col-span-2 relative" style={{ y: imageY }}>
            <motion.div
              animate={{ y: [0, -16, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop"
                alt="Premium Dwomoh Vogue shoe"
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </motion.div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-gold/20 blur-2xl rounded-full" />
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-primary-foreground/40 text-xs font-body">Scroll to explore</span>
          <ChevronDown size={16} className="text-primary-foreground/40" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
