import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const trendingCards = [
  { title: "Men's Collection", image: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=600&h=400&fit=crop", link: "/shop/men" },
  { title: "Women's Collection", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&h=400&fit=crop", link: "/shop/women" },
  { title: "Kids' Collection", image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&h=400&fit=crop", link: "/shop/kids" },
];

const TrendingCard = ({ card }: { card: typeof trendingCards[0] }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link to={card.link}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative overflow-hidden rounded-lg cursor-pointer aspect-[3/4] md:aspect-[4/3]"
      >
        <motion.img
          src={card.image}
          alt={card.title}
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-primary/60 flex flex-col items-center justify-center gap-3"
        >
          <h3 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground">{card.title}</h3>
          <span className="text-gold text-sm font-body">Shop Now →</span>
        </motion.div>
      </motion.div>
    </Link>
  );
};

const TrendingPicks = () => {
  return (
    <section className="py-16 bg-secondary">
      <div className="section-padding">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold mb-10 text-center"
        >
          Trending Now
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {trendingCards.map((card) => (
            <TrendingCard key={card.title} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingPicks;
