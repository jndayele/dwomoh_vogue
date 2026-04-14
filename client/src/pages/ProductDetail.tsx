import { useState, useEffect, useRef, useMemo } from "react";
import SEOHead from "@/components/SEOHead";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Heart, Star, Minus, Plus, CheckCircle, AlertCircle, XCircle,
  ChevronRight, ChevronDown, Truck, ZoomIn, X, Layers, Circle, MapPin, Wrench, MessageSquare
} from "lucide-react";
import { products, colorSwatches, type Product } from "@/data/products";
import { useCartContext } from "@/contexts/CartContext";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { useAuth } from "@/hooks/useAuth";
import ProductCard from "@/components/ProductCard";

const sizeGuide = [
  { uk: 3, cm: 22, inches: "8.7" }, { uk: 4, cm: 22.9, inches: "9.0" },
  { uk: 5, cm: 23.8, inches: "9.4" }, { uk: 6, cm: 24.6, inches: "9.7" },
  { uk: 7, cm: 25.4, inches: "10.0" }, { uk: 8, cm: 26.2, inches: "10.3" },
  { uk: 9, cm: 27.1, inches: "10.7" }, { uk: 10, cm: 27.9, inches: "11.0" },
  { uk: 11, cm: 28.7, inches: "11.3" }, { uk: 12, cm: 29.6, inches: "11.7" },
  { uk: 13, cm: 30.4, inches: "12.0" }, { uk: 14, cm: 31.2, inches: "12.3" },
  { uk: 15, cm: 32.1, inches: "12.6" },
];

function getDeliveryDate(): string {
  const d = new Date();
  let added = 0;
  while (added < 4) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) added++;
  }
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart, toggleWishlist, isInWishlist } = useCartContext();
  const { isLoggedIn } = useAuth();
  const { recentlyViewed, addProduct } = useRecentlyViewed();

  const [selectedColor, setSelectedColor] = useState("");
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedWidth, setSelectedWidth] = useState("Regular");
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState("Full Description");
  const [reviewTab, setReviewTab] = useState("Most Recent");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showAskForm, setShowAskForm] = useState(false);

  const infoPanelRef = useRef<HTMLDivElement>(null);
  const isInfoInView = useInView(infoPanelRef, { amount: 0.1 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const showStickyBar = (isMobile || !isInfoInView) && !!selectedSize;

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]);
      setSelectedSize(null);
      setSelectedWidth(product.widths?.[1] || "Regular");
      setQuantity(1);
      setMainImage(0);
      addProduct(product.id);
    }
  }, [product?.id]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxOpen(false); };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const liked = product ? isInWishlist(product.id) : false;
  const deliveryDate = getDeliveryDate();
  const savings = product?.originalPrice ? product.originalPrice - product.price : 0;

  const relatedProducts = useMemo(
    () => product ? products.filter((p) => p.gender === product.gender && p.id !== product.id).slice(0, 8) : [],
    [product?.id, product?.gender]
  );

  const recentProducts = useMemo(
    () => product ? recentlyViewed.filter((rid) => rid !== product.id).map((rid) => products.find((p) => p.id === rid)).filter(Boolean) as Product[] : [],
    [recentlyViewed, product?.id]
  );

  if (!product) {
    return (
      <div className="section-padding py-20 text-center">
        <h1 className="font-heading text-3xl font-bold mb-4">Product Not Found</h1>
        <p className="text-muted-foreground font-body mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/shop" className="shimmer-button px-6 py-2.5 text-sm font-medium inline-block">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize || product.stock === "out_of_stock") return;
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      width: product.widths ? selectedWidth : null,
      quantity,
    });
    setAddedToCart(true);
    import("sonner").then(({ toast }) => toast(`${product.name} added to cart!`));
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const maxQty = product.stock === "low_stock" && product.stockCount ? product.stockCount : 10;

  return (
    <div className="section-padding py-8">
      <SEOHead title={`${product.name} | Dwomoh Vogue`} description={`${product.name}. GH₵${product.price}. Free delivery on orders over GH₵500.`} url={`/product/${product.id}`} image={product.images?.[0] || product.image} />
      {/* Breadcrumb */}
      <motion.nav initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-sm font-body text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/shop/${product.gender.toLowerCase()}`} className="hover:text-foreground">{product.gender}</Link>
        <ChevronRight size={12} />
        <span className="text-foreground">{product.category}</span>
      </motion.nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12" ref={infoPanelRef}>
        {/* Image Viewer */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div
            className="relative aspect-square rounded-lg overflow-hidden bg-muted cursor-zoom-in group"
            onClick={() => setLightboxOpen(true)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={mainImage}
                src={product.images[mainImage]}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center"
            >
              <ZoomIn size={14} />
            </motion.div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 mt-3 overflow-x-auto">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setMainImage(i)}
                className={`w-16 h-16 rounded-md overflow-hidden shrink-0 border-2 transition-colors ${
                  mainImage === i ? "border-gold" : "border-transparent"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info Panel */}
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground font-body mb-1">{product.category}</p>
            <h1 className="font-heading text-2xl md:text-3xl font-bold">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} className={i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-border"} />)}</div>
              <span className="text-sm text-muted-foreground font-body">{product.rating} ({product.reviews} reviews)</span>
            </div>
          </div>

          {/* Price */}
          <div>
            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold font-body text-gold">GH₵{product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through font-body">GH₵{product.originalPrice}</span>
              )}
            </div>
            {savings > 0 && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="inline-block mt-1 px-3 py-1 rounded-pill bg-destructive/10 text-destructive text-xs font-bold"
              >
                YOU SAVE GH₵{savings}
              </motion.span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 text-sm font-body">
            {product.stock === "in_stock" && (
              <><CheckCircle size={16} className="text-success" /><span className="text-success">In Stock</span></>
            )}
            {product.stock === "low_stock" && (
              <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 2, repeat: Infinity }} className="flex items-center gap-2 text-amber-500">
                <AlertCircle size={16} /><span>Only {product.stockCount} left</span>
              </motion.div>
            )}
            {product.stock === "out_of_stock" && (
              <><XCircle size={16} className="text-destructive" /><span className="text-destructive">Out of Stock</span></>
            )}
          </div>

          {/* Color Selector */}
          <div>
            <p className="text-sm font-body font-medium mb-2">Color: <span className="text-muted-foreground">{selectedColor}</span></p>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <motion.button
                  key={color}
                  whileHover={{ scale: 1.15 }}
                  onClick={() => setSelectedColor(color)}
                  className="relative w-8 h-8 rounded-full border-2"
                  style={{
                    backgroundColor: colorSwatches[color] || "#888",
                    borderColor: "transparent",
                    outline: selectedColor === color ? "2px solid hsl(var(--gold))" : "none",
                    outlineOffset: "2px",
                  }}
                  title={color}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-body font-medium">
                Size (UK): <span className="text-muted-foreground">{selectedSize ? `UK ${selectedSize}` : "Select a size"}</span>
              </p>
              <button onClick={() => setSizeGuideOpen(true)} className="text-xs text-gold font-body hover:underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {[...product.sizes, ...product.unavailableSizes].sort((a, b) => a - b).map((s) => {
                const unavailable = product.unavailableSizes.includes(s);
                return (
                  <button
                    key={s}
                    disabled={unavailable}
                    onClick={() => setSelectedSize(s)}
                    className={`relative w-12 h-10 rounded-md text-sm font-body font-medium transition-all ${
                      unavailable
                        ? "bg-muted text-muted-foreground line-through cursor-not-allowed"
                        : selectedSize === s
                        ? "bg-gold text-gold-foreground"
                        : "bg-card border border-border hover:border-gold"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Width */}
          {product.widths && (
            <div>
              <p className="text-sm font-body font-medium mb-2">Width</p>
              <div className="flex gap-2">
                {product.widths.map((w) => (
                  <button
                    key={w}
                    onClick={() => setSelectedWidth(w)}
                    className={`px-4 py-2 rounded-md text-sm font-body font-medium transition-all ${
                      selectedWidth === w ? "bg-gold text-gold-foreground" : "bg-card border border-border hover:border-gold"
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="text-sm font-body font-medium mb-2">Quantity</p>
            <div className="flex items-center gap-3">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-md bg-muted flex items-center justify-center"
              >
                <Minus size={14} />
              </motion.button>
              <motion.span key={quantity} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="w-8 text-center font-body font-bold">
                {quantity}
              </motion.span>
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                className="w-10 h-10 rounded-md bg-muted flex items-center justify-center"
              >
                <Plus size={14} />
              </motion.button>
            </div>
          </div>

          {/* Add to Cart */}
          <div className="space-y-3">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              disabled={!selectedSize || product.stock === "out_of_stock"}
              className={`w-full shimmer-button py-3.5 text-sm font-bold flex items-center justify-center gap-2 ${
                (!selectedSize || product.stock === "out_of_stock") ? "opacity-50 cursor-not-allowed" : ""
              }`}
              title={!selectedSize ? "Please select a size first" : undefined}
            >
              <AnimatePresence mode="wait">
                {addedToCart ? (
                  <motion.span key="added" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <CheckCircle size={16} /> Added to Cart!
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {product.stock === "out_of_stock" ? "Out of Stock" : "Add to Cart"}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`w-full py-3 rounded-pill border text-sm font-body font-medium flex items-center justify-center gap-2 transition-colors ${
                liked ? "border-destructive text-destructive" : "border-border hover:border-gold"
              }`}
            >
              <Heart size={16} className={liked ? "fill-destructive" : ""} />
              {liked ? "Saved to Wishlist" : "Add to Wishlist"}
            </button>
          </div>

          {/* Delivery */}
          <div className="flex items-center gap-2 text-sm font-body text-success">
            <Truck size={16} />
            Order today, receive by {deliveryDate}
          </div>

          {/* Accordion */}
          <div className="border-t border-border">
            {[
              { title: "Full Description", content: <p className="text-sm font-body text-muted-foreground">{product.description}</p> },
              {
                title: "Materials & Care",
                content: (
                  <ul className="space-y-2">
                    {product.materials.map((m) => (
                      <li key={m} className="flex items-center gap-2 text-sm font-body text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold" /> {m}
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Shipping & Returns",
                content: <p className="text-sm font-body text-muted-foreground">Free standard delivery on orders over GH₵500. 30-day returns.</p>,
              },
            ].map(({ title, content }) => (
              <div key={title} className="border-b border-border">
                <button
                  onClick={() => setOpenAccordion(openAccordion === title ? "" : title)}
                  className="w-full flex items-center justify-between py-4 text-sm font-body font-medium"
                >
                  {title}
                  <motion.div animate={{ rotate: openAccordion === title ? 180 : 0 }}>
                    <ChevronDown size={14} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openAccordion === title && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4">{content}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Materials & Sustainability */}
      <section className="py-16">
        <h2 className="font-heading text-2xl font-bold mb-8">Materials & Sustainability</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Layers, label: product.materials[0] || "Leather Upper" },
            { icon: Circle, label: product.materials[1] || "Rubber Outsole" },
            { icon: MapPin, label: product.materials[2] || "Ghana-Sourced" },
            { icon: Wrench, label: product.materials[3] || "Handcrafted" },
          ].map(({ icon: Icon, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="text-center p-6 rounded-lg bg-muted"
            >
              <Icon size={28} className="mx-auto mb-3 text-gold" />
              <p className="text-sm font-body font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Q&A */}
      <section className="py-12 border-t border-border">
        <h2 className="font-heading text-2xl font-bold mb-8">Questions & Answers</h2>
        <div className="space-y-6">
          {product.qa.map((qa, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="space-y-2"
            >
              <p className="text-sm font-body font-bold">Q: {qa.question}</p>
              <p className="text-sm font-body text-muted-foreground">A: {qa.answer}</p>
              <p className="text-xs text-muted-foreground font-body">— {qa.answeredBy} · {qa.date}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-6">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => setShowAskForm(!showAskForm)}
                className="px-6 py-2.5 rounded-pill border border-gold text-gold text-sm font-body font-medium hover:bg-gold hover:text-gold-foreground transition-colors flex items-center gap-2"
              >
                <MessageSquare size={14} /> Ask a Question
              </button>
              <AnimatePresence>
                {showAskForm && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-6 bg-muted rounded-lg space-y-4">
                      <textarea placeholder="Type your question..." className="w-full p-3 rounded-md border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold" rows={3} />
                      <button
                        onClick={() => {
                          import("sonner").then(({ toast }) => toast("Your question has been submitted!"));
                          setShowAskForm(false);
                        }}
                        className="shimmer-button px-6 py-2.5 text-sm font-medium"
                      >
                        Submit Question
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <Link to="/login" className="text-sm text-gold font-body hover:underline">Log in to ask a question</Link>
          )}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-12 border-t border-border">
        <h2 className="font-heading text-2xl font-bold mb-6">Customer Reviews</h2>

        {/* Summary */}
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="text-center md:text-left">
            <div className="text-5xl font-bold font-body">{product.rating}</div>
            <div className="flex justify-center md:justify-start mt-1">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-gold text-gold" : "text-border"} />)}
            </div>
            <p className="text-sm text-muted-foreground font-body mt-1">{product.reviews} reviews</p>
          </div>
          <div className="flex-1 space-y-1.5">
            {[64, 20, 10, 4, 2].map((pct, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-body">
                <span className="w-12">{5 - i} star</span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                    className="h-full bg-gold rounded-full"
                  />
                </div>
                <span className="w-8 text-right text-muted-foreground">{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-border">
          {["Most Recent", "Highest Rated", "Verified Only"].map((tab) => (
            <button
              key={tab}
              onClick={() => setReviewTab(tab)}
              className={`pb-3 text-sm font-body font-medium transition-colors ${
                reviewTab === tab ? "text-gold border-b-2 border-gold" : "text-muted-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Review cards */}
        <div className="space-y-6">
          {product.reviewsList
            .filter((r) => reviewTab !== "Verified Only" || r.verified)
            .sort((a, b) => reviewTab === "Highest Rated" ? b.rating - a.rating : 0)
            .map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="border-b border-border pb-6"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-gold">{review.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-body font-medium">{review.name}</p>
                    <p className="text-xs text-muted-foreground font-body">{review.date} · Size {review.size}</p>
                  </div>
                  {review.verified && (
                    <span className="ml-auto flex items-center gap-1 text-xs text-success font-body">
                      <CheckCircle size={12} /> Verified
                    </span>
                  )}
                </div>
                <div className="flex mb-2">{Array.from({ length: 5 }).map((_, j) => <Star key={j} size={12} className={j < review.rating ? "fill-gold text-gold" : "text-border"} />)}</div>
                <p className="text-sm font-body font-medium mb-1">{review.title}</p>
                <p className="text-sm font-body text-muted-foreground">{review.body}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground font-body">
                  <span>Helpful? ({review.helpful})</span>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Write a Review */}
        <div className="mt-6">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="px-6 py-2.5 rounded-pill border border-gold text-gold text-sm font-body font-medium hover:bg-gold hover:text-gold-foreground transition-colors"
              >
                Write a Review
              </button>
              <AnimatePresence>
                {showReviewForm && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 p-6 bg-muted rounded-lg space-y-4">
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <motion.button key={i} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                            <Star size={24} className="fill-gold text-gold" />
                          </motion.button>
                        ))}
                      </div>
                      <textarea placeholder="Write your review..." className="w-full p-3 rounded-md border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold" rows={4} />
                      <button
                        onClick={() => {
                          import("sonner").then(({ toast }) => toast("Your review has been submitted!"));
                          setShowReviewForm(false);
                        }}
                        className="shimmer-button px-6 py-2.5 text-sm font-medium"
                      >
                        Submit Review
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            <Link to="/login" className="text-sm text-gold font-body hover:underline">Log in to write a review</Link>
          )}
        </div>
      </section>

      {/* Complete the Look */}
      <section className="py-12 border-t border-border">
        <h2 className="font-heading text-2xl font-bold mb-8">Complete the Look</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {relatedProducts.slice(0, 3).map((p) => (
            <Link key={p.id} to={`/product/${p.id}`}>
              <motion.div whileHover={{ y: -4, rotateY: 3 }} className="bg-card rounded-lg overflow-hidden shadow-card">
                <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" />
                <div className="p-3">
                  <p className="text-sm font-body font-medium">{p.name}</p>
                  <p className="text-sm font-body font-bold text-gold">GH₵{p.price}</p>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-6">
          <button
            onClick={() => {
              relatedProducts.slice(0, 3).forEach((p) => {
                addToCart({ id: p.id, name: p.name, price: p.price, image: p.image, size: product.sizes[0], color: p.colors[0], width: null, quantity: 1 });
              });
              import("sonner").then(({ toast }) => toast("3 items added to cart!"));
            }}
            className="shimmer-button px-8 py-3 text-sm font-bold"
          >
            Add All to Cart
          </button>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-12 border-t border-border">
        <h2 className="font-heading text-2xl font-bold mb-8">You May Also Like</h2>
        <div className="overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-4"
          >
            {[...relatedProducts, ...relatedProducts].map((p, i) => (
              <div key={`${p.id}-${i}`} className="min-w-[240px]">
                <ProductCard product={p} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Recently Viewed */}
      {recentProducts.length >= 2 && (
        <section className="py-12 border-t border-border">
          <h2 className="font-heading text-2xl font-bold mb-8">Recently Viewed</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {recentProducts.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="shrink-0">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-3 bg-card rounded-lg p-3 shadow-card w-64"
                >
                  <img src={p.image} alt={p.name} className="w-14 h-14 rounded-md object-cover" />
                  <div>
                    <p className="text-sm font-body font-medium truncate">{p.name}</p>
                    <p className="text-sm font-body font-bold text-gold">GH₵{p.price}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-foreground/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-3xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button onClick={() => setLightboxOpen(false)} className="absolute -top-10 right-0 text-white">
                <X size={24} />
              </button>
              <img src={product.images[mainImage]} alt={product.name} className="w-full h-full object-contain rounded-lg" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-foreground/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSizeGuideOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="bg-card rounded-lg p-6 max-w-md w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg">Size Guide</h3>
                <button onClick={() => setSizeGuideOpen(false)}><X size={20} /></button>
              </div>
              <table className="w-full text-sm font-body">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-2 text-left">UK Size</th>
                    <th className="py-2 text-left">Length (cm)</th>
                    <th className="py-2 text-left">Length (in)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeGuide.map((row) => (
                    <tr key={row.uk} className="border-b border-border">
                      <td className="py-2">{row.uk}</td>
                      <td className="py-2">{row.cm}</td>
                      <td className="py-2">{row.inches}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Add to Cart Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed bottom-0 left-0 right-0 z-[60] bg-card shadow-[0_-4px_20px_rgba(0,0,0,0.1)] border-t border-border p-3"
          >
            <div className="section-padding flex items-center gap-4">
              <img src={product.image} alt="" className="w-10 h-10 rounded-md object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-body font-medium truncate">{product.name}</p>
                <p className="text-sm font-body font-bold text-gold">GH₵{product.price}</p>
              </div>
              <button onClick={handleAddToCart} className="shimmer-button px-6 py-2.5 text-sm font-medium shrink-0">
                {addedToCart ? "✓ Added!" : "Add to Cart"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductDetail;
