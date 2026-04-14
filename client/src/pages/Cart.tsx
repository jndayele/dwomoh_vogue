import { useState, useRef, useEffect } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { X, Minus, Plus, Heart, ShieldCheck, Truck, Tag, Gift, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCartContext } from "@/contexts/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { products } from "@/data/products";
import { promoCodes, type PromoCode } from "@/data/promoCodes";
import ProductCard from "@/components/ProductCard";

const FREE_SHIPPING_THRESHOLD = 500;

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, cartCount, toggleWishlist } = useCartContext();
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState("");
  const [promoShake, setPromoShake] = useState(false);
  const [loyaltyOn, setLoyaltyOn] = useState(false);
  const [removedItem, setRemovedItem] = useState<any>(null);
  const [showGuestModal, setShowGuestModal] = useState(false);
  const confettiFired = useRef(false);
  const [freeShippingUnlocked, setFreeShippingUnlocked] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Discount calc
  let discount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === "percentage") discount = Math.round(subtotal * (appliedPromo.value / 100));
    else if (appliedPromo.type === "fixed") discount = appliedPromo.value;
  }

  const loyaltyPoints = user?.points || 0;
  const loyaltyDiscount = loyaltyOn ? Math.floor(loyaltyPoints / 10) : 0;

  const shippingCost = appliedPromo?.type === "shipping" ? 0 : (subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 0); // Calculated at checkout
  const total = Math.max(0, subtotal - discount - loyaltyDiscount);

  // Free shipping bar
  const shippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  useEffect(() => {
    if (subtotal >= FREE_SHIPPING_THRESHOLD && !confettiFired.current) {
      confettiFired.current = true;
      setFreeShippingUnlocked(true);
    }
  }, [subtotal]);

  const handleRemove = (item: any) => {
    setRemovedItem(item);
    removeFromCart(item.id, item.size, item.color);
    const timeout = setTimeout(() => setRemovedItem(null), 4000);
    toast(
      <div className="flex items-center gap-2 font-body">
        <span>{item.name} removed.</span>
        <button
          onClick={() => {
            clearTimeout(timeout);
            // Re-add
            const { addToCart } = useCartContext as any; // Will use context
            setRemovedItem(null);
          }}
          className="text-gold font-bold underline"
        >
          Undo
        </button>
      </div>
    );
  };

  const handleApplyPromo = () => {
    setPromoError("");
    const code = promoInput.trim().toUpperCase();
    const found = promoCodes.find((p) => p.code === code);
    if (!found) {
      setPromoShake(true);
      setPromoError("Invalid or expired code.");
      setTimeout(() => setPromoShake(false), 500);
      return;
    }
    if (subtotal < found.minOrder) {
      setPromoShake(true);
      setPromoError(`Minimum order of GH₵${found.minOrder} required.`);
      setTimeout(() => setPromoShake(false), 500);
      return;
    }
    setAppliedPromo(found);
    toast.success(`${found.label} applied!`);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      setShowGuestModal(true);
    } else {
      navigate("/checkout");
    }
  };

  // Upsell: products not in cart
  const cartIds = cartItems.map((c) => c.id);
  const upsellProducts = products.filter((p) => !cartIds.includes(p.id)).slice(0, 3);

  if (cartItems.length === 0 && !removedItem) {
    return (
      <div className="section-padding py-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <motion.div
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6"
        >
          <ShoppingBag size={80} className="text-muted-foreground/30" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold mb-3"
        >
          Your cart is empty
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-muted-foreground font-body mb-6"
        >
          Looks like you haven't added anything yet.
        </motion.p>
        <div className="flex gap-3">
          <Link to="/shop" className="shimmer-button px-8 py-3 text-sm font-bold">
            Start Shopping
          </Link>
          <button
            onClick={() => toast("Wishlist page coming soon!")}
            className="px-6 py-3 border border-border rounded-pill text-sm font-medium hover:bg-muted transition-colors"
          >
            View Wishlist
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding py-8 md:py-12">
      <SEOHead title="Your Cart | Dwomoh Vogue" description="Review your cart and proceed to checkout." url="/cart" noindex />
      <motion.h1
        initial={{ opacity: 0, filter: "blur(10px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.6 }}
        className="font-heading text-2xl md:text-3xl font-bold mb-8"
      >
        Your Cart ({cartCount} {cartCount === 1 ? "item" : "items"})
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left: Items */}
        <div className="lg:col-span-3 space-y-0">
          <p className="text-sm font-body font-medium text-muted-foreground mb-4">Items</p>
          <AnimatePresence>
            {cartItems.map((item, idx) => {
              const product = products.find((p) => p.id === item.id);
              return (
                <motion.div
                  key={`${item.id}-${item.size}-${item.color}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -80 }}
                  transition={{ delay: idx * 0.07 }}
                  className="flex gap-4 py-4 border-b border-border"
                >
                  <Link to={`/product/${item.id}`}>
                    <img
                      src={item.image || product?.image || ""}
                      alt={item.name}
                      className="w-20 h-20 rounded-lg object-cover bg-muted"
                    />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/product/${item.id}`} className="font-body font-medium text-sm hover:text-gold transition-colors">
                      {item.name || product?.name}
                    </Link>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-xs text-muted-foreground font-body">
                      {item.size > 0 && <span>Size: UK {item.size}</span>}
                      {item.color && <span>Color: {item.color}</span>}
                      {item.width && <span>Width: {item.width}</span>}
                    </div>
                    <p className="text-xs text-muted-foreground font-body mt-1">GH₵{item.price}</p>

                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center border border-border rounded-pill overflow-hidden">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          disabled={item.quantity <= 1}
                          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground disabled:opacity-30"
                        >
                          <Minus size={14} />
                        </motion.button>
                        <span className="w-8 text-center text-sm font-bold font-body">{item.quantity}</span>
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          disabled={item.quantity >= 10}
                          onClick={() => updateQuantity(item.id, item.size, item.color, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-foreground disabled:opacity-30"
                        >
                          <Plus size={14} />
                        </motion.button>
                      </div>

                      <button
                        onClick={() => {
                          toggleWishlist(item.id);
                          removeFromCart(item.id, item.size, item.color);
                          toast.success("Saved to wishlist!");
                        }}
                        className="text-xs text-gold font-body hover:underline"
                      >
                        Save for Later
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <motion.button
                      whileHover={{ color: "hsl(0 80% 50%)" }}
                      onClick={() => {
                        removeFromCart(item.id, item.size, item.color);
                        toast(`${item.name || "Item"} removed from cart.`);
                      }}
                      className="p-1 text-muted-foreground"
                    >
                      <X size={16} />
                    </motion.button>
                    <span className="font-body font-bold text-sm text-gold">
                      GH₵{item.price * item.quantity}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Free Shipping Bar */}
          <div className="mt-6 p-4 bg-muted rounded-lg">
            {subtotal < FREE_SHIPPING_THRESHOLD ? (
              <>
                <p className="text-sm font-body mb-2">
                  Add <span className="font-bold text-gold">GH₵{FREE_SHIPPING_THRESHOLD - subtotal}</span> more for <span className="font-bold">FREE delivery!</span>
                </p>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full rounded-full bg-gold"
                  />
                </div>
              </>
            ) : (
              <motion.p
                initial={{ opacity: 0, filter: "blur(8px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                className="text-sm font-body font-bold"
                style={{ color: "#2D7A46" }}
              >
                <Truck size={16} className="inline mr-1" /> You have unlocked FREE delivery!
              </motion.p>
            )}
          </div>

          {/* Upsell */}
          {upsellProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8"
            >
              <h3 className="font-body font-medium text-sm text-muted-foreground mb-4">Customers who bought these also loved</h3>
              <div className="grid grid-cols-3 gap-3">
                {upsellProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-xl p-6 lg:sticky lg:top-24">
            <h3 className="font-heading text-xl font-bold mb-4">Order Summary</h3>

            <div className="space-y-3 font-body text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">GH₵{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-muted-foreground text-xs">Calculated at checkout</span>
              </div>
              {appliedPromo && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-between"
                  style={{ color: "#2D7A46" }}
                >
                  <span className="flex items-center gap-1">
                    <Tag size={12} /> Discount ({appliedPromo.label})
                    <button onClick={() => setAppliedPromo(null)} className="text-xs underline ml-1 text-muted-foreground">Remove</button>
                  </span>
                  <span>-GH₵{discount}</span>
                </motion.div>
              )}
              {loyaltyOn && loyaltyDiscount > 0 && (
                <motion.div
                  initial={{ opacity: 0, filter: "blur(6px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  className="flex justify-between"
                  style={{ color: "#2D7A46" }}
                >
                  <span>Loyalty Points</span>
                  <span>-GH₵{loyaltyDiscount}</span>
                </motion.div>
              )}
              <div className="border-t border-border pt-3 flex justify-between text-base font-bold">
                <span>Total</span>
                <span className="text-gold">GH₵{total}</span>
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-5">
              <motion.div
                animate={promoShake ? { x: [-8, 8, -8, 8, 0] } : {}}
                className="flex gap-2"
              >
                <input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code"
                  disabled={!!appliedPromo}
                  className="flex-1 px-4 py-2.5 border border-border rounded-pill text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold bg-background disabled:opacity-50"
                />
                <button
                  onClick={handleApplyPromo}
                  disabled={!!appliedPromo || !promoInput.trim()}
                  className="shimmer-button px-5 py-2.5 text-sm font-bold disabled:opacity-50"
                >
                  Apply
                </button>
              </motion.div>
              {promoError && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="text-xs text-destructive mt-1 font-body"
                >
                  {promoError}
                </motion.p>
              )}
            </div>

            {/* Loyalty Toggle */}
            {isLoggedIn && loyaltyPoints > 0 && (
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-body font-medium">Use loyalty points</p>
                  <p className="text-xs text-muted-foreground font-body">{loyaltyPoints} points = GH₵{Math.floor(loyaltyPoints / 10)}</p>
                </div>
                <motion.button
                  layout
                  onClick={() => setLoyaltyOn(!loyaltyOn)}
                  className={`w-12 h-6 rounded-full p-0.5 flex ${loyaltyOn ? "justify-end bg-gold" : "justify-start bg-border"}`}
                >
                  <motion.div layout className="w-5 h-5 rounded-full bg-card shadow" />
                </motion.button>
              </div>
            )}

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="shimmer-button w-full py-3.5 text-sm font-bold mt-6"
            >
              Proceed to Checkout
            </button>

            {/* Security Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-4 flex justify-center gap-4"
            >
              {["SSL Secured", "PCI Compliant", "Safe Checkout"].map((badge) => (
                <div key={badge} className="flex items-center gap-1 text-[10px] text-muted-foreground font-body">
                  <ShieldCheck size={12} />
                  {badge}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Guest Checkout Modal */}
      <AnimatePresence>
        {showGuestModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm"
              onClick={() => setShowGuestModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.93 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
              <div className="moving-border bg-card rounded-xl p-8 max-w-sm w-full text-center shadow-xl">
                <h3 className="font-heading text-xl font-bold mb-2">Ready to checkout?</h3>
                <p className="text-sm text-muted-foreground font-body mb-6">Log in for a faster experience or continue as guest.</p>
                <div className="space-y-3">
                  <Link to="/login" className="shimmer-button w-full py-3 text-sm font-bold block text-center">
                    Log In
                  </Link>
                  <Link to="/signup" className="w-full py-3 border border-border rounded-pill text-sm font-medium block text-center hover:bg-muted transition-colors">
                    Create Account
                  </Link>
                  <button
                    onClick={() => {
                      setShowGuestModal(false);
                      navigate("/checkout?guest=true");
                    }}
                    className="w-full py-3 text-sm text-muted-foreground font-body hover:text-foreground transition-colors"
                  >
                    Continue as Guest
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Cart;
