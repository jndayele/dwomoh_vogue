import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Package, Printer, Truck, CheckCircle2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { dummyOrders } from "@/data/accountData";
import { toast } from "sonner";

const steps = [
  { icon: Package, label: "Start Your Return", desc: "Log in and select your order below." },
  { icon: Printer, label: "Print Label", desc: "We email you a prepaid return label." },
  { icon: Truck, label: "Ship It Back", desc: "Drop off at any courier location." },
  { icon: CheckCircle2, label: "Get Refund", desc: "Refund processed within 5-7 business days." },
];

const Returns = () => {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [returnSuccess, setReturnSuccess] = useState<string | null>(null);

  // Get delivered orders
  let allOrders: any[] = [];
  try { allOrders = JSON.parse(localStorage.getItem("dv_orders") || "[]"); } catch {}
  allOrders = [...allOrders, ...dummyOrders];
  const deliveredOrders = allOrders.filter((o: any) => o.status === "delivered");

  const handleStartReturn = () => {
    if (!isLoggedIn) {
      toast("Please log in to start a return.");
      navigate("/login");
      return;
    }
    setModalOpen(true);
  };

  const handleSelectOrder = (orderNumber: string) => {
    setReturnSuccess(orderNumber);
    setTimeout(() => {
      setModalOpen(false);
      toast.success(`Return initiated for order ${orderNumber}. Check your email for the prepaid label.`);
    }, 500);
  };

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <SEOHead title="Returns & Refunds | Dwomoh Vogue" description="30-day returns on all unworn shoes. Learn how to start a return and track your refund status." url="/returns" />
      <div className="max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-8"
        >
          Returns & Refunds
        </motion.h1>

        {/* Policy callout */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4 p-6 rounded-xl bg-gold/10 border border-gold/20 mb-10">
          <RefreshCw size={32} className="text-gold shrink-0" />
          <p className="font-body text-sm font-medium">30-day returns on all unworn shoes in original packaging.</p>
        </motion.div>

        {/* Steps */}
        <h2 className="font-heading text-xl font-bold mb-6">How It Works</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, type: "spring" }}
              viewport={{ once: true }}
              className="text-center p-4 rounded-xl border border-border bg-card"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-3">
                <step.icon size={20} className="text-gold" />
              </div>
              <p className="font-heading font-bold text-sm mb-1">{step.label}</p>
              <p className="text-xs text-muted-foreground font-body">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Policy details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="p-6 rounded-xl border border-border bg-card">
            <h3 className="font-heading font-bold text-sm mb-3 text-foreground">Eligible for return:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-gold mt-0.5 shrink-0" /> Unworn shoes in original condition.</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-gold mt-0.5 shrink-0" /> Original packaging with all tags attached.</li>
              <li className="flex items-start gap-2"><CheckCircle2 size={14} className="text-gold mt-0.5 shrink-0" /> Returned within 30 days of delivery.</li>
            </ul>
          </div>
          <div className="p-6 rounded-xl border border-border bg-card">
            <h3 className="font-heading font-bold text-sm mb-3 text-foreground">Not eligible:</h3>
            <ul className="space-y-2 text-sm text-muted-foreground font-body">
              <li className="flex items-start gap-2"><X size={14} className="text-destructive mt-0.5 shrink-0" /> Worn or damaged shoes.</li>
              <li className="flex items-start gap-2"><X size={14} className="text-destructive mt-0.5 shrink-0" /> Items without original packaging.</li>
              <li className="flex items-start gap-2"><X size={14} className="text-destructive mt-0.5 shrink-0" /> Sale items marked as Final Sale.</li>
              <li className="flex items-start gap-2"><X size={14} className="text-destructive mt-0.5 shrink-0" /> Custom or personalised orders.</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <button onClick={handleStartReturn} className="shimmer-button px-8 py-3 text-sm font-bold rounded-pill">Start a Return</button>
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-lg mx-auto bg-card rounded-2xl border border-border p-6 shadow-xl max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-heading text-xl font-bold">Select an Order to Return</h2>
                <button onClick={() => setModalOpen(false)} className="p-2 rounded-full hover:bg-muted"><X size={18} /></button>
              </div>

              {returnSuccess ? (
                <div className="text-center py-8">
                  <CheckCircle2 size={48} className="text-gold mx-auto mb-3" />
                  <p className="font-body text-sm">Return initiated!</p>
                </div>
              ) : deliveredOrders.length === 0 ? (
                <p className="text-center text-muted-foreground font-body py-8">No eligible orders found for return.</p>
              ) : (
                <div className="space-y-3">
                  {deliveredOrders.map((order: any) => (
                    <div key={order.orderId} className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-gold/40 transition-colors">
                      <div>
                        <p className="text-sm font-medium font-body">{order.orderNumber}</p>
                        <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString()}</p>
                        <div className="flex gap-1 mt-2">
                          {order.items?.slice(0, 3).map((item: any, i: number) => (
                            <div key={i} className="w-8 h-8 bg-muted rounded overflow-hidden">
                              {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                            </div>
                          ))}
                        </div>
                      </div>
                      <button onClick={() => handleSelectOrder(order.orderNumber)} className="px-4 py-2 text-sm font-medium rounded-pill border border-gold text-gold hover:bg-gold hover:text-gold-foreground transition-colors">
                        Select
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Returns;
