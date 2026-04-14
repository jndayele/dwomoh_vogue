import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const NewArrivals = () => {
  const items = [...products.slice(0, 6), ...products.slice(0, 6)];

  return (
    <section className="py-16 overflow-hidden">
      <div className="section-padding flex items-end justify-between mb-8">
        <motion.h2
          initial={{ opacity: 0, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold gold-gradient-text"
        >
          New Arrivals
        </motion.h2>
        <Link to="/shop/new-arrivals">
          <motion.span
            whileHover={{ x: 4 }}
            className="text-sm text-gold font-body flex items-center gap-1"
          >
            View All <ArrowRight size={14} />
          </motion.span>
        </Link>
      </div>

      <div className="relative group">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-4"
        >
          {items.map((product, i) => (
            <div key={`${product.id}-${i}`} className="min-w-[240px] md:min-w-[280px]">
              <ProductCard product={product} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default NewArrivals;
