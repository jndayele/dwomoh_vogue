import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Abena Mensah",
    location: "Accra, Ghana",
    avatar: "A",
    rating: 5,
    text: "I bought the Crosscross Slides for my husband and he absolutely loves them. The quality is unmatched — you can tell they're handcrafted with care. Dwomoh Vogue is now our go-to brand!",
    product: "Crosscross Slide",
  },
  {
    id: 2,
    name: "Kwame Asante",
    location: "Kumasi, Ghana",
    avatar: "K",
    rating: 5,
    text: "Finally, a Ghanaian brand that delivers premium quality. My Ahenema Classic turned heads at a traditional ceremony. Comfortable and stylish — exactly what I needed.",
    product: "Ahenema Classic",
  },
  {
    id: 3,
    name: "Efua Boateng",
    location: "Takoradi, Ghana",
    avatar: "E",
    rating: 5,
    text: "The Gold Heel Sandals are absolutely gorgeous! I wore them to a wedding and got so many compliments. The craftsmanship is world-class. Proudly Ghana made!",
    product: "Gold Heel Sandal",
  },
  {
    id: 4,
    name: "Yaw Darko",
    location: "Tema, Ghana",
    avatar: "Y",
    rating: 5,
    text: "I've been buying shoes from Dwomoh Vogue for over a year now. Their Easywear Loafers are perfect for the office — sleek, comfortable, and durable. Highly recommend!",
    product: "Easywear Loafer",
  },
  {
    id: 5,
    name: "Adwoa Sarpong",
    location: "Cape Coast, Ghana",
    avatar: "A",
    rating: 5,
    text: "Ordered the Kente Flat Sandals and they arrived beautifully packaged. The attention to detail is incredible. Supporting local craftsmanship never felt this good!",
    product: "Kente Flat Sandal",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((p) => (p + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const next = () => {
    setDirection(1);
    setCurrent((p) => (p + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="py-16 bg-secondary">
      <div className="section-padding">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          className="font-heading text-2xl md:text-4xl font-bold text-center mb-10"
        >
          What Our Customers Say
        </motion.h2>

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={t.id}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 60 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-card rounded-2xl p-8 md:p-10 shadow-card text-center relative"
            >
              <Quote size={40} className="text-gold/20 mx-auto mb-4" />

              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>

              <p className="text-foreground/80 font-body text-base md:text-lg leading-relaxed mb-6 italic">
                "{t.text}"
              </p>

              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                  <span className="text-gold-foreground font-bold text-lg">{t.avatar}</span>
                </div>
                <div>
                  <p className="font-heading font-bold text-sm">{t.name}</p>
                  <p className="text-muted-foreground text-xs font-body">{t.location}</p>
                </div>
                <span className="text-gold text-xs font-body">Purchased: {t.product}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav arrows */}
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 rounded-full bg-card border border-border shadow-sm flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 rounded-full bg-card border border-border shadow-sm flex items-center justify-center hover:bg-muted transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === current ? "bg-gold w-6" : "bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
