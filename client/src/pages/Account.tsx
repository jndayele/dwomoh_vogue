import { useState, useEffect, useRef, useCallback } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import {
  User, Package, Heart, MapPin, CreditCard, Star, Settings, LogOut,
  Camera, ChevronDown, ChevronUp, Truck, Copy, Check, Trash2, Plus,
  Eye, EyeOff, ShoppingBag, Search, Menu, AlertTriangle,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCartContext } from "@/contexts/CartContext";
import { products } from "@/data/products";
import {
  dummyPointsHistory, dummySavedAddresses, dummySavedCards, dummyReferral,
  dummyOrders, defaultNotificationPrefs,
  type SavedAddress, type SavedCard, type PointsHistoryEntry, type OrderMilestone,
} from "@/data/accountData";
import { toast } from "sonner";

const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "track", label: "Track Order", icon: Truck },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "payments", label: "Payment Methods", icon: CreditCard },
  { id: "loyalty", label: "Loyalty Points", icon: Star },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type TabId = typeof TABS[number]["id"];

// ── helpers ──
const getLS = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
  catch { return fallback; }
};
const setLS = (key: string, val: unknown) => localStorage.setItem(key, JSON.stringify(val));

// ── Number Ticker ──
const NumberTicker = ({ value, prefix = "" }: { value: number; prefix?: string }) => {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    const duration = 1200;
    const stepTime = 16;
    const steps = duration / stepTime;
    const inc = end / steps;
    const timer = setInterval(() => {
      start += inc;
      if (start >= end) { setDisplay(end); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, stepTime);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{prefix}{display.toLocaleString()}</span>;
};

// ── Status Badge ──
const statusColors: Record<string, string> = {
  processing: "bg-blue-100 text-blue-700",
  confirmed: "bg-amber-100 text-amber-700",
  packed: "bg-purple-100 text-purple-700",
  shipped: "bg-indigo-100 text-indigo-700",
  "out for delivery": "bg-amber-100 text-amber-700",
  delivered: "bg-green-100 text-green-700",
  returned: "bg-red-100 text-red-700",
};

const StatusBadge = ({ status }: { status: string }) => (
  <span className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize ${statusColors[status] || "bg-muted text-muted-foreground"}`}>
    {status}
  </span>
);

// ── Main Component ──
const Account = () => {
  const { user, isLoggedIn, logout, login } = useAuth();
  const { cartItems, wishlistItems, toggleWishlist, addToCart, cartCount } = useCartContext();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get("tab") as TabId | null;
  const [activeTab, setActiveTab] = useState<TabId>(tabParam && TABS.some(t => t.id === tabParam) ? tabParam : "profile");
  const [mobileTabOpen, setMobileTabOpen] = useState(false);

  useEffect(() => {
    if (tabParam && TABS.some(t => t.id === tabParam)) setActiveTab(tabParam);
  }, [tabParam]);

  const switchTab = (id: TabId) => {
    setActiveTab(id);
    setSearchParams({ tab: id });
    setMobileTabOpen(false);
  };

  if (!isLoggedIn) return <Navigate to="/login" state={{ from: "/account" }} replace />;

  const avatar = localStorage.getItem("dv_avatar");
  const initial = user?.name?.[0] || "U";

  return (
    <div className="min-h-[60vh] section-padding py-8">
      <SEOHead title="My Account | Dwomoh Vogue" description="Manage your profile, orders, wishlist, and loyalty points." url="/account" noindex />
      <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto">
        {/* ── Sidebar (desktop) ── */}
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-28 space-y-6">
            {/* Avatar & name */}
            <div className="flex flex-col items-center text-center">
              <motion.div whileHover={{ scale: 1.05 }} className="w-14 h-14 rounded-full bg-gold flex items-center justify-center overflow-hidden">
                {avatar ? <img src={avatar} className="w-full h-full object-cover" /> : <span className="text-gold-foreground font-bold text-lg">{initial}</span>}
              </motion.div>
              <p className="mt-2 font-heading font-bold text-sm">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>

            {/* Nav */}
            <nav className="space-y-1">
              {TABS.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => switchTab(tab.id)}
                    whileHover={!isActive ? { x: 4 } : {}}
                    className={`relative w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-body transition-colors ${isActive ? "text-gold font-medium bg-gold/5" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="account-tab-bar"
                        className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold rounded-full"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <Icon size={16} />
                    {tab.label}
                    {tab.id === "wishlist" && wishlistItems.length > 0 && (
                      <span className="ml-auto text-[10px] bg-gold text-gold-foreground w-5 h-5 rounded-full flex items-center justify-center">{wishlistItems.length}</span>
                    )}
                  </motion.button>
                );
              })}
            </nav>

            <div className="border-t border-border pt-2">
              <motion.button
                whileHover={{ backgroundColor: "rgba(239,68,68,0.08)" }}
                onClick={() => { logout(); navigate("/"); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-destructive font-body"
              >
                <LogOut size={16} />
                Logout
              </motion.button>
            </div>
          </div>
        </aside>

        {/* ── Mobile tab selector ── */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileTabOpen(!mobileTabOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-card border border-border rounded-lg"
          >
            <span className="font-heading font-medium text-sm">{TABS.find(t => t.id === activeTab)?.label}</span>
            <ChevronDown size={16} className={`transition-transform ${mobileTabOpen ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {mobileTabOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-2 bg-card border border-border rounded-lg overflow-hidden shadow-lg"
              >
                {TABS.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => switchTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm ${activeTab === tab.id ? "text-gold bg-gold/5 font-medium" : "text-muted-foreground hover:bg-muted"}`}
                    >
                      <Icon size={16} />
                      {tab.label}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Tab Content ── */}
        <div className="flex-1 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {activeTab === "profile" && <ProfileTab />}
              {activeTab === "orders" && <OrdersTab />}
              {activeTab === "wishlist" && <WishlistTab />}
              {activeTab === "track" && <TrackOrderTab />}
              {activeTab === "addresses" && <AddressesTab />}
              {activeTab === "payments" && <PaymentsTab />}
              {activeTab === "loyalty" && <LoyaltyTab />}
              {activeTab === "settings" && <SettingsTab />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 1 — PROFILE
// ══════════════════════════════════════════════════
const ProfileTab = () => {
  const { user, login } = useAuth();
  const [avatar, setAvatar] = useState<string | null>(localStorage.getItem("dv_avatar"));
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: getLS("dv_user_phone", ""),
    dob: getLS("dv_user_dob", ""),
    gender: getLS("dv_user_gender", "Prefer not to say"),
  });
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const b64 = reader.result as string;
      localStorage.setItem("dv_avatar", b64);
      setAvatar(b64);
      toast.success("Profile photo updated!");
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setSaving("saving");
    await new Promise(r => setTimeout(r, 500));
    const updatedUser = { ...user!, name: form.name, email: form.email };
    login(updatedUser);
    setLS("dv_user_phone", form.phone);
    setLS("dv_user_dob", form.dob);
    setLS("dv_user_gender", form.gender);
    setSaving("saved");
    toast.success("Profile updated successfully!");
    setTimeout(() => setSaving("idle"), 2000);
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">My Profile</h2>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />

      {/* Avatar */}
      <div className="flex flex-col items-center mb-8">
        <motion.div
          whileHover={{ scale: 1.04 }}
          onClick={() => fileRef.current?.click()}
          className="relative w-20 h-20 rounded-full bg-gold flex items-center justify-center overflow-hidden cursor-pointer group"
        >
          {avatar ? <img src={avatar} className="w-full h-full object-cover" /> : <span className="text-gold-foreground font-bold text-2xl">{user?.name?.[0]}</span>}
          <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera size={24} className="text-background" />
          </div>
        </motion.div>
        <button onClick={() => fileRef.current?.click()} className="mt-2 text-sm text-gold font-medium">Change Photo</button>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
        {[
          { label: "Full Name", key: "name" as const, type: "text" },
          { label: "Email Address", key: "email" as const, type: "email" },
          { label: "Phone Number", key: "phone" as const, type: "tel" },
          { label: "Date of Birth", key: "dob" as const, type: "date" },
        ].map(field => (
          <div key={field.key} className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">{field.label}</label>
            <input
              type={field.type}
              value={form[field.key]}
              onChange={e => setForm(p => ({ ...p, [field.key]: e.target.value }))}
              className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors"
            />
          </div>
        ))}
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-muted-foreground">Gender</label>
          <select
            value={form.gender}
            onChange={e => setForm(p => ({ ...p, gender: e.target.value }))}
            className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold"
          >
            {["Prefer not to say", "Male", "Female", "Non-binary", "Other"].map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving !== "idle"}
        className="mt-6 shimmer-button px-8 py-3 rounded-pill text-sm font-bold w-full max-w-2xl flex items-center justify-center gap-2"
      >
        {saving === "saving" && <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-4 h-4 border-2 border-gold-foreground border-t-transparent rounded-full" />}
        {saving === "saved" && <Check size={16} />}
        {saving === "idle" ? "Save Changes" : saving === "saving" ? "Saving..." : "Saved!"}
      </button>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 2 — ORDERS
// ══════════════════════════════════════════════════
const OrdersTab = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    let stored = getLS("dv_orders", []);
    if (stored.length === 0) {
      stored = dummyOrders;
      setLS("dv_orders", stored);
    } else {
      // merge seed orders if not present
      const ids = stored.map((o: any) => o.orderNumber);
      dummyOrders.forEach(d => {
        if (!ids.includes(d.orderNumber)) stored.push(d);
      });
      setLS("dv_orders", stored);
    }
    setOrders(stored);
  }, []);

  if (orders.length === 0) {
    return (
      <div>
        <h2 className="font-heading text-2xl font-bold mb-1">Order History</h2>
        <div className="h-0.5 bg-gold/30 w-16 mb-6" />
        <div className="text-center py-16">
          <p className="text-xl text-muted-foreground mb-2">No orders yet.</p>
          <p className="text-sm text-muted-foreground mb-6">Your order history will appear here after your first purchase.</p>
          <a href="/shop" className="shimmer-button px-6 py-3 rounded-pill text-sm font-bold inline-block">Start Shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Order History</h2>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />
      <div className="space-y-3">
        {orders.map((order: any, idx: number) => (
          <motion.div
            key={order.orderNumber}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06 }}
            className="border border-border rounded-xl overflow-hidden bg-card"
          >
            {/* Collapsed row */}
            <button
              onClick={() => setExpanded(expanded === order.orderNumber ? null : order.orderNumber)}
              className="w-full flex flex-wrap items-center gap-3 px-4 py-4 text-left"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{order.orderNumber}</p>
                <p className="text-xs text-muted-foreground">{new Date(order.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
              </div>
              <div className="flex -space-x-2">
                {order.items?.slice(0, 3).map((it: any, i: number) => (
                  <img key={i} src={it.image} className="w-10 h-10 rounded-lg border-2 border-background object-cover" />
                ))}
              </div>
              <p className="text-sm font-bold text-gold">GH₵{order.total}</p>
              <StatusBadge status={order.status} />
              <motion.div animate={{ rotate: expanded === order.orderNumber ? 180 : 0 }}>
                <ChevronDown size={16} className="text-muted-foreground" />
              </motion.div>
            </button>

            {/* Expanded */}
            <AnimatePresence>
              {expanded === order.orderNumber && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 border-t border-border pt-4 space-y-4">
                    {/* Items */}
                    <div className="space-y-2">
                      {order.items?.map((it: any, i: number) => (
                        <div key={i} className="flex items-center gap-3">
                          <img src={it.image} className="w-14 h-14 rounded-lg object-cover" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{it.name}</p>
                            <p className="text-xs text-muted-foreground">Size {it.size} · {it.color} · Qty {it.quantity}</p>
                          </div>
                          <p className="text-sm font-medium">GH₵{it.price * it.quantity}</p>
                        </div>
                      ))}
                    </div>

                    {/* Shipping & payment */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
                      <div>
                        <p className="font-medium text-foreground text-sm mb-1">Shipping Address</p>
                        <p>{order.shippingAddress?.firstName} {order.shippingAddress?.lastName}</p>
                        <p>{order.shippingAddress?.line1}, {order.shippingAddress?.city}</p>
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm mb-1">Payment</p>
                        <p>{order.paymentMethod}</p>
                        <p className="capitalize">{order.deliveryMethod} delivery</p>
                      </div>
                    </div>

                    {/* Timeline */}
                    {order.milestones && (
                      <div className="flex flex-col md:flex-row gap-2 md:gap-0 md:items-center md:justify-between mt-4">
                        {order.milestones.map((m: OrderMilestone, i: number) => (
                          <motion.div
                            key={m.label}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: i * 0.15, type: "spring", stiffness: 300 }}
                            className="flex md:flex-col items-center gap-2 md:gap-1 flex-1"
                          >
                            <motion.div
                              animate={m.active ? { scale: [1, 1.3, 1] } : {}}
                              transition={m.active ? { repeat: Infinity, duration: 1.5 } : {}}
                              className={`w-4 h-4 rounded-full shrink-0 ${m.completed || m.active ? "bg-gold" : "bg-muted"}`}
                            />
                            <div className="md:text-center">
                              <p className={`text-xs ${m.completed || m.active ? "font-bold text-foreground" : "text-muted-foreground"}`}>{m.label}</p>
                              {m.date && <p className="text-[10px] text-muted-foreground">{m.date}</p>}
                              {m.active && <p className="text-[10px] text-amber-600">In progress...</p>}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 3 — WISHLIST
// ══════════════════════════════════════════════════
const WishlistTab = () => {
  const { wishlistItems, toggleWishlist, addToCart } = useCartContext();
  const wishlisted = products.filter(p => wishlistItems.includes(p.id));
  const [addedIds, setAddedIds] = useState<number[]>([]);

  const handleAddToCart = (p: typeof products[0]) => {
    addToCart({ id: p.id, name: p.name, price: p.price, image: p.image, size: p.sizes[0], color: p.colors[0], width: null, quantity: 1 });
    setAddedIds(prev => [...prev, p.id]);
    setTimeout(() => setAddedIds(prev => prev.filter(i => i !== p.id)), 1500);
    toast.success(`${p.name} added to cart!`);
  };

  if (wishlisted.length === 0) {
    return (
      <div>
        <h2 className="font-heading text-2xl font-bold mb-1">My Wishlist</h2>
        <div className="h-0.5 bg-gold/30 w-16 mb-6" />
        <div className="text-center py-16">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <Heart size={64} className="mx-auto text-muted-foreground/30" />
          </motion.div>
          <p className="text-xl text-muted-foreground mt-4 mb-2">Your wishlist is empty.</p>
          <p className="text-sm text-muted-foreground mb-6">Heart any product to save it here.</p>
          <a href="/shop" className="shimmer-button px-6 py-3 rounded-pill text-sm font-bold inline-block">Browse Products</a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">My Wishlist ({wishlisted.length})</h2>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {wishlisted.map((p, idx) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ delay: idx * 0.07 }}
              className="border border-border rounded-xl overflow-hidden bg-card group"
            >
              <a href={`/product/${p.id}`} className="block aspect-square overflow-hidden">
                <img src={p.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </a>
              <div className="p-4 space-y-2">
                <p className="font-heading font-medium text-sm">{p.name}</p>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-gold">GH₵{p.price}</span>
                  {p.originalPrice && <span className="text-xs text-muted-foreground line-through">GH₵{p.originalPrice}</span>}
                </div>
                <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full ${p.stock === "in_stock" ? "bg-green-100 text-green-700" : p.stock === "low_stock" ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"}`}>
                  {p.stock === "in_stock" ? "In Stock" : p.stock === "low_stock" ? "Low Stock" : "Out of Stock"}
                </span>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => handleAddToCart(p)}
                    className="flex-1 shimmer-button py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1"
                  >
                    {addedIds.includes(p.id) ? <><Check size={14} /> Added!</> : <><ShoppingBag size={14} /> Add to Cart</>}
                  </button>
                  <button
                    onClick={() => toggleWishlist(p.id)}
                    className="px-3 py-2 border border-border rounded-lg text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 4 — TRACK ORDER
// ══════════════════════════════════════════════════
const TrackOrderTab = () => {
  const [orders] = useState<any[]>(() => getLS("dv_orders", []));
  const [trackId, setTrackId] = useState("");
  const [tracked, setTracked] = useState<any | null>(null);
  const [mode, setMode] = useState<"auto" | "manual">("auto");
  const [error, setError] = useState("");
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    if (orders.length > 0 && mode === "auto") {
      const active = orders.find((o: any) => o.status !== "delivered" && o.status !== "returned") || orders[0];
      setTracked(active);
    }
  }, [orders, mode]);

  const handleTrack = async () => {
    setError("");
    setSearching(true);
    await new Promise(r => setTimeout(r, 800));
    const found = orders.find((o: any) => o.orderNumber === trackId);
    setSearching(false);
    if (found) { setTracked(found); }
    else { setError("Order not found. Check your order ID."); }
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Track Your Order</h2>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />

      {mode === "auto" && tracked && (
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">Tracking order <span className="font-medium text-foreground">#{tracked.orderNumber}</span></p>
          <button onClick={() => { setMode("manual"); setTracked(null); }} className="text-xs text-gold hover:underline mt-1">Track a different order</button>
        </div>
      )}

      {mode === "manual" && (
        <div className="mb-6 max-w-md">
          <p className="text-sm text-muted-foreground mb-2">Enter your order ID to track it</p>
          <div className="flex gap-2">
            <motion.input
              animate={error ? { x: [0, -8, 8, -8, 0] } : {}}
              value={trackId}
              onChange={e => setTrackId(e.target.value)}
              placeholder="DV-XXXXXXXX-XXXX"
              className="flex-1 px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50"
            />
            <button onClick={handleTrack} disabled={searching} className="shimmer-button px-6 py-2.5 rounded-lg text-sm font-bold">
              {searching ? "Searching..." : "Track Order"}
            </button>
          </div>
          {error && <p className="text-xs text-destructive mt-2">{error}</p>}
          {orders.length > 0 && <button onClick={() => { setMode("auto"); setTracked(null); }} className="text-xs text-gold hover:underline mt-2">Back to latest order</button>}
        </div>
      )}

      {tracked && (
        <div className="space-y-6">
          {/* Order info card */}
          <div className="flex flex-wrap items-center gap-4 p-4 bg-card border border-border rounded-xl">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{tracked.orderNumber}</p>
              <p className="text-xs text-muted-foreground">{new Date(tracked.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
            </div>
            <p className="font-bold text-gold">GH₵{tracked.total}</p>
            <StatusBadge status={tracked.status} />
          </div>

          {/* Vertical timeline */}
          {tracked.milestones && (
            <div className="space-y-0 pl-2">
              {tracked.milestones.map((m: OrderMilestone, i: number) => (
                <motion.div
                  key={m.label}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.15, type: "spring", stiffness: 300 }}
                  className="flex gap-4 relative"
                >
                  {/* Connector line */}
                  {i < tracked.milestones.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: i * 0.15 + 0.1 }}
                      className={`absolute left-[7px] top-5 w-0.5 h-full origin-top ${m.completed ? "bg-gold" : "bg-muted"}`}
                    />
                  )}
                  <motion.div
                    animate={m.active ? { scale: [1, 1.3, 1] } : {}}
                    transition={m.active ? { repeat: Infinity, duration: 1.5 } : {}}
                    className={`w-4 h-4 rounded-full shrink-0 mt-0.5 ${m.completed || m.active ? "bg-gold" : "bg-muted"}`}
                  />
                  <div className="pb-6">
                    <p className={`text-sm ${m.completed || m.active ? "font-bold" : "text-muted-foreground"}`}>{m.label}</p>
                    {m.date && <p className="text-xs text-muted-foreground">{m.date}</p>}
                    {m.active && <p className="text-xs text-amber-600">In progress...</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* Estimated delivery */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <motion.div animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Truck size={18} className="text-gold" />
            </motion.div>
            <span>Estimated delivery: {new Date(tracked.estimatedDelivery).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
          </div>
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 5 — ADDRESSES
// ══════════════════════════════════════════════════
const AddressesTab = () => {
  const [addresses, setAddresses] = useState<SavedAddress[]>(() => {
    const s = getLS<SavedAddress[]>("dv_addresses", []);
    if (s.length === 0) { setLS("dv_addresses", dummySavedAddresses); return dummySavedAddresses; }
    return s;
  });
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [editing, setEditing] = useState<SavedAddress | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const emptyAddr: SavedAddress = { id: "", label: "", fullName: "", phone: "", line1: "", line2: "", city: "", region: "", postal: "", country: "Ghana", isDefault: false };
  const [form, setForm] = useState<SavedAddress>(emptyAddr);

  const save = (updated: SavedAddress[]) => { setAddresses(updated); setLS("dv_addresses", updated); };

  const handleSave = () => {
    if (modal === "add") {
      const newAddr = { ...form, id: `addr-${Date.now()}` };
      save([...addresses, newAddr]);
    } else if (editing) {
      save(addresses.map(a => a.id === editing.id ? { ...form } : a));
    }
    setModal(null);
    setEditing(null);
    toast.success("Address saved!");
  };

  const handleSetDefault = (id: string) => {
    save(addresses.map(a => ({ ...a, isDefault: a.id === id })));
  };

  const handleDelete = () => {
    if (deleteId) save(addresses.filter(a => a.id !== deleteId));
    setDeleteId(null);
    toast.success("Address deleted.");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-heading text-2xl font-bold">Saved Addresses</h2>
        <button onClick={() => { setForm(emptyAddr); setModal("add"); }} className="text-sm text-gold border border-gold rounded-lg px-3 py-1.5 hover:bg-gold/10 transition-colors flex items-center gap-1"><Plus size={14} /> Add New Address</button>
      </div>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />

      {addresses.length === 0 ? (
        <div className="text-center py-16">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }}><MapPin size={64} className="mx-auto text-muted-foreground/30" /></motion.div>
          <p className="text-xl text-muted-foreground mt-4 mb-2">No saved addresses yet.</p>
          <button onClick={() => { setForm(emptyAddr); setModal("add"); }} className="shimmer-button px-6 py-3 rounded-pill text-sm font-bold">Add Your First Address</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence>
            {addresses.map((addr, idx) => (
              <motion.div key={addr.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ scale: 0.8, opacity: 0 }} transition={{ delay: idx * 0.07 }} className="p-4 border border-border rounded-xl bg-card space-y-2">
                <div className="flex items-center gap-2">
                  <p className="font-heading font-medium text-sm">{addr.label}</p>
                  {addr.isDefault && <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/20 text-gold font-medium">Default</span>}
                </div>
                <p className="text-sm">{addr.fullName} · {addr.phone}</p>
                <p className="text-xs text-muted-foreground">{addr.line1}{addr.line2 ? `, ${addr.line2}` : ""}</p>
                <p className="text-xs text-muted-foreground">{addr.city}, {addr.region} {addr.postal}</p>
                <div className="flex gap-2 pt-1">
                  <button onClick={() => { setForm(addr); setEditing(addr); setModal("edit"); }} className="text-xs text-gold hover:underline">Edit</button>
                  <button onClick={() => setDeleteId(addr.id)} className="text-xs text-destructive hover:underline">Delete</button>
                  {!addr.isDefault && <button onClick={() => handleSetDefault(addr.id)} className="text-xs text-muted-foreground hover:underline">Set as Default</button>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setModal(null)}>
            <motion.div initial={{ scale: 0.93 }} animate={{ scale: 1 }} exit={{ scale: 0.93 }} onClick={e => e.stopPropagation()} className="bg-card rounded-xl p-6 w-full max-w-md shadow-xl space-y-4">
              <h3 className="font-heading text-lg font-bold">{modal === "add" ? "Add New Address" : "Edit Address"}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { label: "Label", key: "label" as const, placeholder: "Home, Office..." },
                  { label: "Full Name", key: "fullName" as const },
                  { label: "Phone", key: "phone" as const },
                  { label: "Address Line 1", key: "line1" as const },
                  { label: "Address Line 2", key: "line2" as const },
                  { label: "City", key: "city" as const },
                  { label: "Region", key: "region" as const },
                  { label: "Postal Code", key: "postal" as const },
                  { label: "Country", key: "country" as const },
                ].map(f => (
                  <div key={f.key} className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">{f.label}</label>
                    <input value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                ))}
              </div>
              <button onClick={handleSave} className="w-full shimmer-button py-3 rounded-pill text-sm font-bold">Save Address</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setDeleteId(null)}>
            <motion.div initial={{ scale: 0.93 }} animate={{ scale: 1 }} exit={{ scale: 0.93 }} onClick={e => e.stopPropagation()} className="bg-card rounded-xl p-6 w-full max-w-sm shadow-xl text-center space-y-4">
              <p className="font-medium">Delete this address?</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2 border border-border rounded-lg text-sm">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-2 bg-destructive text-destructive-foreground rounded-lg text-sm font-bold">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 6 — PAYMENT METHODS
// ══════════════════════════════════════════════════
const PaymentsTab = () => {
  const [cards, setCards] = useState<SavedCard[]>(() => {
    const s = getLS<SavedCard[]>("dv_payment_methods", []);
    if (s.length === 0) { setLS("dv_payment_methods", dummySavedCards); return dummySavedCards; }
    return s;
  });
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [form, setForm] = useState({ number: "", expiry: "", cvv: "", name: "", showCvv: false });

  const save = (updated: SavedCard[]) => { setCards(updated); setLS("dv_payment_methods", updated); };

  const detectType = (num: string): "visa" | "mastercard" => num.startsWith("5") ? "mastercard" : "visa";

  const formatCardNum = (val: string) => val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const formatExpiry = (val: string) => {
    const clean = val.replace(/\D/g, "").slice(0, 4);
    return clean.length > 2 ? clean.slice(0, 2) + "/" + clean.slice(2) : clean;
  };

  const handleAdd = () => {
    const digits = form.number.replace(/\s/g, "");
    if (digits.length < 16 || !form.expiry || !form.name) { toast.error("Please fill all fields."); return; }
    const newCard: SavedCard = { id: `card-${Date.now()}`, type: detectType(digits), last4: digits.slice(-4), expiry: form.expiry, name: form.name, isDefault: cards.length === 0 };
    save([...cards, newCard]);
    setShowModal(false);
    setForm({ number: "", expiry: "", cvv: "", name: "", showCvv: false });
    toast.success("Card added!");
  };

  const handleSetDefault = (id: string) => save(cards.map(c => ({ ...c, isDefault: c.id === id })));
  const handleDelete = () => { if (deleteId) save(cards.filter(c => c.id !== deleteId)); setDeleteId(null); toast.success("Card removed."); };

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h2 className="font-heading text-2xl font-bold">Payment Methods</h2>
        <button onClick={() => setShowModal(true)} className="text-sm text-gold border border-gold rounded-lg px-3 py-1.5 hover:bg-gold/10 transition-colors flex items-center gap-1"><Plus size={14} /> Add New Card</button>
      </div>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />

      {cards.length === 0 ? (
        <div className="text-center py-16">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }}><CreditCard size={64} className="mx-auto text-muted-foreground/30" /></motion.div>
          <p className="text-xl text-muted-foreground mt-4 mb-2">No payment methods saved.</p>
          <button onClick={() => setShowModal(true)} className="shimmer-button px-6 py-3 rounded-pill text-sm font-bold">Add Your First Card</button>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {cards.map((card, idx) => (
              <motion.div key={card.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ x: -100, opacity: 0 }} transition={{ delay: idx * 0.07 }} className="flex items-center gap-4 p-4 border border-border rounded-xl bg-card">
                <div className={`w-10 h-7 rounded flex items-center justify-center text-xs font-bold ${card.type === "visa" ? "bg-blue-100 text-blue-700" : "bg-orange-100 text-orange-700"}`}>
                  {card.type === "visa" ? "VISA" : "MC"}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">•••• •••• •••• {card.last4}</p>
                  <p className="text-xs text-muted-foreground">Expires {card.expiry} · {card.name}</p>
                </div>
                {card.isDefault && <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/20 text-gold font-medium">Default</span>}
                <div className="flex gap-2">
                  {!card.isDefault && <button onClick={() => handleSetDefault(card.id)} className="text-xs text-muted-foreground hover:underline">Set Default</button>}
                  <button onClick={() => setDeleteId(card.id)} className="text-xs text-destructive hover:underline">Remove</button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Add card modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.93 }} animate={{ scale: 1 }} exit={{ scale: 0.93 }} onClick={e => e.stopPropagation()} className="bg-card rounded-xl p-6 w-full max-w-md shadow-xl space-y-4">
              <h3 className="font-heading text-lg font-bold">Add New Card</h3>
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Card Number</label>
                  <div className="relative">
                    <input value={form.number} onChange={e => setForm(p => ({ ...p, number: formatCardNum(e.target.value) }))} placeholder="1234 5678 9012 3456" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 pr-14" />
                    <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold ${form.number.replace(/\s/g, "").startsWith("5") ? "text-orange-600" : "text-blue-600"}`}>
                      {form.number.length > 0 ? (form.number.replace(/\s/g, "").startsWith("5") ? "MC" : "VISA") : ""}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">Expiry</label>
                    <input value={form.expiry} onChange={e => setForm(p => ({ ...p, expiry: formatExpiry(e.target.value) }))} placeholder="MM/YY" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-muted-foreground">CVV</label>
                    <div className="relative">
                      <input type={form.showCvv ? "text" : "password"} value={form.cvv} onChange={e => setForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g, "").slice(0, 3) }))} placeholder="123" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50 pr-10" />
                      <button type="button" onClick={() => setForm(p => ({ ...p, showCvv: !p.showCvv }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">{form.showCvv ? <EyeOff size={14} /> : <Eye size={14} />}</button>
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-muted-foreground">Cardholder Name</label>
                  <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Name on card" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
                </div>
              </div>
              <button onClick={handleAdd} className="w-full shimmer-button py-3 rounded-pill text-sm font-bold">Add Card</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setDeleteId(null)}>
            <motion.div initial={{ scale: 0.93 }} animate={{ scale: 1 }} exit={{ scale: 0.93 }} onClick={e => e.stopPropagation()} className="bg-card rounded-xl p-6 w-full max-w-sm shadow-xl text-center space-y-4">
              <p className="font-medium">Remove this card?</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2 border border-border rounded-lg text-sm">Cancel</button>
                <button onClick={handleDelete} className="flex-1 py-2 bg-destructive text-destructive-foreground rounded-lg text-sm font-bold">Remove</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 7 — LOYALTY POINTS
// ══════════════════════════════════════════════════
const LoyaltyTab = () => {
  const { user } = useAuth();
  const points = user?.points || 526;
  const [history] = useState<PointsHistoryEntry[]>(() => {
    const s = getLS<PointsHistoryEntry[]>("dv_points_history", []);
    if (s.length === 0) { setLS("dv_points_history", dummyPointsHistory); return dummyPointsHistory; }
    return s;
  });
  const [copied, setCopied] = useState(false);
  const progress = Math.min((points / 1000) * 100, 100);

  const handleCopy = () => {
    navigator.clipboard.writeText(dummyReferral.link);
    setCopied(true);
    toast.success("Referral link copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Loyalty Points</h2>
      <div className="h-0.5 bg-gold/30 w-16 mb-6" />

      {/* Balance card */}
      <div className="p-6 bg-card border border-border rounded-xl mb-6">
        <div className="text-center mb-4">
          <p className="text-4xl font-bold font-heading"><NumberTicker value={points} /></p>
          <p className="text-sm text-muted-foreground">Total Points</p>
          <p className="text-lg font-medium text-gold mt-1">Worth GH₵ <NumberTicker value={Math.floor(points / 10)} /></p>
        </div>
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Next reward at 1000 points</span>
            <span>{1000 - points} more to go</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 1, ease: "easeOut" }} className="h-full bg-gold rounded-full" />
          </div>
        </div>
      </div>

      {/* How to earn */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[
          { icon: ShoppingBag, text: "Earn 1 point per GH₵ 1 spent on any order" },
          { icon: Star, text: "Earn 50 bonus points for every verified review" },
          { icon: User, text: "Earn 100 points when you refer a friend" },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-3 p-4 border border-border rounded-xl">
            <item.icon size={20} className="text-gold shrink-0 mt-0.5" />
            <p className="text-sm text-muted-foreground">{item.text}</p>
          </div>
        ))}
      </div>

      {/* Referral */}
      <div className="p-4 border border-border rounded-xl mb-6 space-y-3">
        <h3 className="font-heading font-bold">Refer a Friend</h3>
        <p className="text-sm text-muted-foreground">{dummyReferral.reward}</p>
        <div className="flex items-center gap-2">
          <div className="flex-1 px-3 py-2 bg-muted rounded-lg text-sm truncate">{dummyReferral.link}</div>
          <button onClick={handleCopy} className="shimmer-button px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-1">
            {copied ? <><Check size={14} /> Copied!</> : <><Copy size={14} /> Copy Link</>}
          </button>
        </div>
        <p className="text-xs text-muted-foreground">You have referred {dummyReferral.friendsReferred} friend so far.</p>
      </div>

      {/* History */}
      <h3 className="font-medium mb-3">Points History</h3>
      <div className="space-y-2">
        {history.map((entry, idx) => (
          <motion.div key={entry.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} whileHover={{ x: entry.type === "earned" ? 4 : 0 }} className="flex items-center justify-between p-3 border border-border rounded-lg">
            <div>
              <p className="text-sm">{entry.action}</p>
              <p className="text-xs text-muted-foreground">{entry.date}</p>
            </div>
            <span className={`text-sm font-bold ${entry.type === "earned" ? "text-green-600" : "text-red-500"}`}>
              {entry.points > 0 ? "+" : ""}{entry.points}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════
// TAB 8 — SETTINGS
// ══════════════════════════════════════════════════
const SettingsTab = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [pw, setPw] = useState({ current: "", newPw: "", confirm: "" });
  const [pwError, setPwError] = useState("");
  const [pwSaved, setPwSaved] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [prefs, setPrefs] = useState(() => getLS("dv_notification_prefs", defaultNotificationPrefs));
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteText, setDeleteText] = useState("");

  const handlePwSave = () => {
    setPwError("");
    const storedPw = localStorage.getItem("dv_password") || "Ghana2025";
    if (pw.current !== storedPw) { setPwError("Current password is incorrect."); setShaking(true); setTimeout(() => setShaking(false), 500); return; }
    if (pw.newPw.length < 8) { setPwError("New password must be at least 8 characters."); setShaking(true); setTimeout(() => setShaking(false), 500); return; }
    if (pw.newPw !== pw.confirm) { setPwError("Passwords do not match."); setShaking(true); setTimeout(() => setShaking(false), 500); return; }
    localStorage.setItem("dv_password", pw.newPw);
    setPw({ current: "", newPw: "", confirm: "" });
    setPwSaved(true);
    toast.success("Password updated!");
    setTimeout(() => setPwSaved(false), 2000);
  };

  const togglePref = (key: string) => {
    const updated = { ...prefs, [key]: !prefs[key as keyof typeof prefs] };
    setPrefs(updated);
    setLS("dv_notification_prefs", updated);
  };

  const handleDeleteAccount = () => {
    ["dv_user", "dv_cart", "dv_wishlist", "dv_orders", "dv_addresses", "dv_payment_methods", "dv_points_history", "dv_notification_prefs", "dv_avatar", "dv_password", "dv_user_phone", "dv_user_dob", "dv_user_gender"].forEach(k => localStorage.removeItem(k));
    logout();
    navigate("/");
    toast("Your account has been deleted.");
  };

  // password strength
  const strength = pw.newPw.length === 0 ? 0 : pw.newPw.length < 6 ? 1 : pw.newPw.length < 10 ? 2 : 3;
  const strengthLabels = ["", "Weak", "Fair", "Strong"];
  const strengthColors = ["", "bg-red-500", "bg-amber-500", "bg-green-500"];

  return (
    <div>
      <h2 className="font-heading text-2xl font-bold mb-1">Account Settings</h2>
      <div className="h-0.5 bg-gold/30 w-16 mb-8" />

      {/* Change password */}
      <div className="max-w-md mb-10">
        <h3 className="font-medium mb-4">Change Password</h3>
        <motion.div animate={shaking ? { x: [0, -8, 8, -8, 0] } : {}} className="space-y-3">
          {[
            { label: "Current Password", key: "current" as const },
            { label: "New Password", key: "newPw" as const },
            { label: "Confirm New Password", key: "confirm" as const },
          ].map(f => (
            <div key={f.key} className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">{f.label}</label>
              <input type="password" value={pw[f.key]} onChange={e => setPw(p => ({ ...p, [f.key]: e.target.value }))} className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-gold/50" />
              {f.key === "newPw" && pw.newPw.length > 0 && (
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden"><div className={`h-full ${strengthColors[strength]} transition-all`} style={{ width: `${(strength / 3) * 100}%` }} /></div>
                  <span className="text-[10px] text-muted-foreground">{strengthLabels[strength]}</span>
                </div>
              )}
            </div>
          ))}
          {pwError && <p className="text-xs text-destructive">{pwError}</p>}
          <button onClick={handlePwSave} className="shimmer-button px-6 py-2.5 rounded-pill text-sm font-bold flex items-center gap-2">
            {pwSaved ? <><Check size={14} /> Updated!</> : "Update Password"}
          </button>
        </motion.div>
      </div>

      {/* Notifications */}
      <div className="max-w-md mb-10">
        <h3 className="font-medium mb-4">Email Notifications</h3>
        <div className="space-y-3">
          {[
            { key: "orderUpdates", label: "Order Updates", desc: "Shipping and delivery notifications" },
            { key: "promotions", label: "Promotions", desc: "Sales, discounts and new arrivals" },
            { key: "backInStock", label: "Back in Stock", desc: "When wishlisted items are back in stock" },
            { key: "newsletter", label: "Newsletter", desc: "Weekly style tips and brand news" },
          ].map(item => (
            <div key={item.key} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <button onClick={() => togglePref(item.key)} className={`w-11 h-6 rounded-full transition-colors relative ${prefs[item.key as keyof typeof prefs] ? "bg-gold" : "bg-muted"}`}>
                <motion.div layout className={`absolute top-0.5 w-5 h-5 rounded-full bg-background shadow ${prefs[item.key as keyof typeof prefs] ? "left-[22px]" : "left-0.5"}`} transition={{ type: "spring", stiffness: 400, damping: 30 }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="max-w-md border border-destructive/30 rounded-xl p-4">
        <h3 className="font-medium text-destructive mb-2">Danger Zone</h3>
        <p className="text-sm text-muted-foreground mb-4">Permanently delete your account and all associated data.</p>
        <motion.button
          whileHover={{ backgroundColor: "rgba(239,68,68,0.08)" }}
          onClick={() => setDeleteModal(true)}
          className="px-4 py-2 border border-destructive text-destructive rounded-lg text-sm font-medium"
        >
          Delete My Account
        </motion.button>
      </div>

      {/* Delete modal */}
      <AnimatePresence>
        {deleteModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/40 backdrop-blur-sm" onClick={() => setDeleteModal(false)}>
            <motion.div initial={{ scale: 0.93 }} animate={{ scale: 1 }} exit={{ scale: 0.93 }} onClick={e => e.stopPropagation()} className="bg-card rounded-xl p-6 w-full max-w-sm shadow-xl space-y-4">
              <div className="flex items-center gap-2 text-destructive"><AlertTriangle size={20} /><h3 className="font-bold">Delete Account</h3></div>
              <p className="text-sm text-muted-foreground">This action cannot be undone. Type <strong>DELETE</strong> to confirm.</p>
              <input value={deleteText} onChange={e => setDeleteText(e.target.value)} placeholder="Type DELETE" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-destructive/50" />
              <div className="flex gap-3">
                <button onClick={() => setDeleteModal(false)} className="flex-1 py-2 border border-border rounded-lg text-sm">Cancel</button>
                <motion.button
                  animate={{ opacity: deleteText === "DELETE" ? 1 : 0.4 }}
                  disabled={deleteText !== "DELETE"}
                  onClick={handleDeleteAccount}
                  className="flex-1 py-2 bg-destructive text-destructive-foreground rounded-lg text-sm font-bold disabled:cursor-not-allowed"
                >
                  Delete My Account
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Account;
