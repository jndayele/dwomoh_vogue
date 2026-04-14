import { motion } from "framer-motion";
import SEOHead from "@/components/SEOHead";
import { Link } from "react-router-dom";
import { Home, ShoppingBag } from "lucide-react";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { products } from "@/data/products";

const NotFound = () => {
  const { recentlyViewed } = useRecentlyViewed();
  const recentProducts = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 4);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-20 relative overflow-hidden">
      <SEOHead title="Page Not Found | Dwomoh Vogue" description="Sorry, we could not find that page." noindex />
      {/* Background beams */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-gold to-transparent"
            style={{ top: `${20 + i * 15}%`, left: 0, right: 0 }}
            animate={{ opacity: [0, 0.5, 0], x: [-100, 100] }}
            transition={{ repeat: Infinity, duration: 4 + i, delay: i * 0.5 }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center section-padding">
        {/* 404 */}
        <motion.h1
          className="text-8xl md:text-9xl font-heading font-bold bg-gradient-to-r from-gold to-amber-500 bg-clip-text text-transparent mb-4"
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ repeat: Infinity, duration: 5 }}
          style={{ backgroundSize: "200% 200%" }}
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-heading text-2xl md:text-3xl font-bold mb-3"
        >
          This page walked away.
        </motion.h2>
        <p className="text-muted-foreground font-body mb-8">The page you're looking for doesn't exist or has been moved.</p>

        {/* Floating shoe */}
        <motion.div
          animate={{ y: [0, -16, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="text-6xl mb-8"
        >
          👟
        </motion.div>

        <div className="flex gap-4 justify-center">
          <Link to="/" className="shimmer-button px-6 py-3 text-sm font-bold rounded-pill inline-flex items-center gap-2">
            <Home size={16} /> Go Home
          </Link>
          <Link to="/shop" className="px-6 py-3 text-sm font-bold rounded-pill border-2 border-gold text-gold hover:bg-gold hover:text-gold-foreground transition-colors inline-flex items-center gap-2">
            <ShoppingBag size={16} /> Browse Shop
          </Link>
        </div>

        {/* Recently viewed */}
        {recentProducts.length > 0 && (
          <div className="mt-16 max-w-2xl mx-auto">
            <h3 className="font-heading font-bold text-lg mb-4">You were looking at...</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recentProducts.map((p: any) => (
                <Link key={p.id} to={`/product/${p.id}`} className="p-3 rounded-xl border border-border bg-card hover:border-gold/40 transition-colors">
                  <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-2">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs font-medium font-body truncate">{p.name}</p>
                  <p className="text-xs text-gold font-bold">GH₵{p.price}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotFound;
