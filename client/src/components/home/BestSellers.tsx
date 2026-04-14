import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { categories, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const BestSellers = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? products
    : products.filter(
        (p) =>
          p.category.toLowerCase().includes(activeCategory.toLowerCase()) ||
          p.gender.toLowerCase() === activeCategory.toLowerCase()
      );

  return (
    <section className="py-16">
      {/* Category Chips */}
      <div className="section-padding mb-10">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <Link
              key={cat}
              to={cat === "All" ? "/shop" : `/shop?category=${encodeURIComponent(cat)}`}
              onClick={(e) => { e.preventDefault(); setActiveCategory(cat); }}
              onDoubleClick={() => window.location.href = cat === "All" ? "/shop" : `/shop?category=${encodeURIComponent(cat)}`}
              className="relative px-4 py-2 rounded-pill text-sm font-body font-medium whitespace-nowrap transition-colors shrink-0"
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="category-chip"
                  className="absolute inset-0 bg-gold rounded-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className={`relative z-10 ${activeCategory === cat ? "text-gold-foreground" : "text-foreground"}`}>
                {cat}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="section-padding">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold mb-8"
        >
          Best Sellers
        </motion.h2>

        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {filtered.slice(0, 8).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-block shimmer-button px-8 py-3 text-sm font-bold font-body tracking-wide"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
