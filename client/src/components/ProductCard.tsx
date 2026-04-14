import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Star, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { useCartContext } from "@/contexts/CartContext";

const badgeStyles: Record<string, string> = {
  NEW: "bg-gold text-gold-foreground",
  SALE: "bg-destructive text-destructive-foreground",
  "BEST SELLER": "bg-primary text-primary-foreground",
  TRENDING: "bg-gold/20 text-gold border border-gold",
  "LOW STOCK": "bg-destructive/10 text-destructive border border-destructive/30",
};

const ProductCard = ({ product }: { product: Product }) => {
  const [hovered, setHovered] = useState(false);
  const { addToCart, toggleWishlist, isInWishlist } = useCartContext();
  const liked = isInWishlist(product.id);

  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="group relative bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow cursor-pointer"
      >
        <div className="relative aspect-square overflow-hidden bg-muted">
          <AnimatePresence>
            <motion.img
              key={hovered ? "hover" : "default"}
              src={hovered ? product.hoverImage : product.image}
              alt={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>

          {product.badge && (
            <span className={`absolute top-3 left-3 px-2 py-1 rounded-pill text-[10px] font-bold font-body tracking-wider ${badgeStyles[product.badge] || "bg-muted text-foreground"}`}>
              {product.badge}
            </span>
          )}

          <motion.button
            whileTap={{ scale: 1.3 }}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWishlist(product.id); }}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center"
          >
            <Heart size={14} className={liked ? "fill-destructive text-destructive" : "text-foreground"} />
          </motion.button>

          <AnimatePresence>
            {hovered && (
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    size: product.sizes?.[0] || 0,
                    color: product.colors?.[0] || "",
                    width: null,
                    quantity: 1,
                  });
                  import("sonner").then(({ toast }) => toast(
                    <div className="flex items-center gap-2 font-body">
                      <span>Added to cart!</span>
                      <a href="/cart" className="text-gold font-bold underline">View Cart</a>
                    </div>
                  ));
                }}
                className="absolute bottom-3 left-3 right-3 shimmer-button py-2 text-xs font-medium flex items-center justify-center gap-1"
              >
                <Plus size={12} /> Quick Add
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <div className="p-3">
          <p className="text-sm font-body font-medium truncate">{product.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="font-body font-bold text-sm">
              {product.originalPrice ? (
                <>
                  <span className="text-gold">GH₵{product.price}</span>
                  <span className="text-muted-foreground line-through text-xs ml-1">GH₵{product.originalPrice}</span>
                </>
              ) : (
                `GH₵${product.price}`
              )}
            </span>
          </div>
          <div className="flex items-center gap-1 mt-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={10} className={i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-border"} />
              ))}
            </div>
            <span className="text-[10px] text-muted-foreground font-body">({product.reviews})</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
