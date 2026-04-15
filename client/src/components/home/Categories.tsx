import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Crisscross",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop",
    href: "/shop?category=Crosscross",
  },
  {
    name: "Easywear",
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=300&h=300&fit=crop",
    href: "/shop?category=Loafers",
  },
  {
    name: "Denim Jeans",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=300&h=300&fit=crop",
    href: "/shop?category=Sport",
  },
  {
    name: "Ladies Slippers",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=300&h=300&fit=crop",
    href: "/shop?category=Sandals",
  },
  {
    name: "Ahenema",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop",
    href: "/shop?category=Ahenema",
  },
];

const Categories = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="section-padding">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          className="font-heading text-2xl md:text-4xl font-bold text-center mb-8 md:mb-10"
        >
          Shop by Category
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link
                to={cat.href}
                className="group flex flex-col items-center gap-3"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-muted border-2 border-transparent group-hover:border-gold transition-all duration-300">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-300" />
                </div>
                <span className="font-heading font-bold text-sm md:text-base text-center group-hover:text-gold transition-colors">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
