import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, Truck, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { dummyOrders } from "@/data/accountData";

const TrackOrder = () => {
  const { isLoggedIn } = useAuth();
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setResult(null);

    setTimeout(() => {
      // Check localStorage orders first
      let allOrders: any[] = [];
      try {
        allOrders = JSON.parse(localStorage.getItem("dv_orders") || "[]");
      } catch {}
      // Merge with dummy orders
      allOrders = [...allOrders, ...dummyOrders];

      const found = allOrders.find(
        (o: any) => o.orderNumber?.toLowerCase() === orderId.toLowerCase()
      );

      if (found) {
        setResult(found);
      } else {
        setError(true);
      }
      setLoading(false);
    }, 1200);
  };

  const milestoneIcons: Record<string, any> = {
    "Order Placed": Package,
    "Confirmed": CheckCircle2,
    "Packed": Package,
    "Shipped": Truck,
    "Delivered": MapPin,
  };

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <SEOHead title="Track Your Order | Dwomoh Vogue" description="Enter your order ID and email to track your Dwomoh Vogue shipment." url="/track-order" />
      <div className="max-w-2xl mx-auto">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-2"
        >
          Track Your Order
        </motion.h1>
        <p className="text-center text-muted-foreground font-body mb-8">
          Enter your order details below to track your shipment.
        </p>

        {/* Form */}
        <motion.form
          onSubmit={handleTrack}
          animate={error ? { x: [-8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="space-y-4 mb-8"
        >
          <div>
            <label className="text-sm font-medium font-body block mb-1.5">Order ID</label>
            <input
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. DV-20250614-7823"
              required
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold transition-all"
            />
          </div>
          <div>
            <label className="text-sm font-medium font-body block mb-1.5">Email used at checkout</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              type="email"
              required
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold transition-all"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full shimmer-button py-3 text-sm font-bold rounded-pill flex items-center justify-center gap-2"
          >
            {loading ? (
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-5 h-5 border-2 border-gold-foreground border-t-transparent rounded-full" />
            ) : (
              <>
                <Search size={16} />
                Track My Order
              </>
            )}
          </button>
        </motion.form>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center p-4 rounded-lg bg-destructive/10 text-destructive text-sm font-body mb-6"
            >
              No order found with that ID. Please check and try again.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-card border border-border rounded-xl p-6 space-y-6"
            >
              {/* Order info */}
              <div className="grid grid-cols-2 gap-4 text-sm font-body">
                <div><span className="text-muted-foreground">Order number:</span> <span className="font-medium">{result.orderNumber}</span></div>
                <div><span className="text-muted-foreground">Date:</span> <span className="font-medium">{new Date(result.date).toLocaleDateString()}</span></div>
                <div><span className="text-muted-foreground">Delivery method:</span> <span className="font-medium capitalize">{result.deliveryMethod}</span></div>
                <div><span className="text-muted-foreground">Estimated delivery:</span> <span className="font-medium">{new Date(result.estimatedDelivery).toLocaleDateString()}</span></div>
              </div>

              {/* Items */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {result.items?.map((item: any, i: number) => (
                  <div key={i} className="flex items-center gap-3 bg-muted rounded-lg p-3 min-w-[200px]">
                    <div className="w-12 h-12 bg-muted-foreground/10 rounded-md overflow-hidden">
                      {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">Qty: {item.quantity || 1}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Timeline */}
              <div className="space-y-0">
                {result.milestones?.map((m: any, i: number) => {
                  const Icon = milestoneIcons[m.label] || Clock;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.2 }}
                      className="flex gap-4 relative"
                    >
                      {/* Line */}
                      <div className="flex flex-col items-center">
                        <motion.div
                          animate={m.active ? { scale: [1, 1.35, 1] } : {}}
                          transition={m.active ? { repeat: Infinity, duration: 2 } : {}}
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            m.completed ? "bg-gold text-gold-foreground" : m.active ? "bg-gold/30 text-gold" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <Icon size={14} />
                        </motion.div>
                        {i < result.milestones.length - 1 && (
                          <div className={`w-0.5 h-8 ${m.completed ? "bg-gold" : "bg-border"}`} />
                        )}
                      </div>
                      <div className="pb-6">
                        <p className={`text-sm font-medium ${m.completed || m.active ? "text-foreground" : "text-muted-foreground"}`}>{m.label}</p>
                        <p className="text-xs text-muted-foreground">{m.date || "Pending"}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <p className="text-xs text-muted-foreground text-center italic">
                External carrier tracking coming soon.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Guest CTA */}
        {!isLoggedIn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 p-6 rounded-xl border-2 border-gold/30 bg-card text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 rounded-xl border-2 border-transparent animate-pulse" style={{ background: "linear-gradient(90deg, transparent, hsl(var(--gold) / 0.2), transparent)", backgroundSize: "200% 100%" }} />
            <p className="font-heading font-bold text-lg mb-2 relative z-10">Create an account to track all your orders automatically.</p>
            <div className="flex gap-3 justify-center mt-4 relative z-10">
              <Link to="/signup" className="shimmer-button px-6 py-2.5 text-sm font-medium rounded-pill">Create Account</Link>
              <Link to="/login" className="px-6 py-2.5 text-sm font-medium rounded-pill border border-border hover:bg-muted transition-colors">Log In</Link>
            </div>
          </motion.div>
        )}

        {isLoggedIn && (
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground font-body mb-2">You can also track orders in your account dashboard.</p>
            <Link to="/account?tab=orders" className="text-sm text-gold font-medium hover:underline">Go to Account →</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;
