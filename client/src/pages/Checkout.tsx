import { useState, useEffect, useRef } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Lock, Truck, Zap, MapPin, CreditCard, Smartphone, Check, Copy,
  ChevronDown, ArrowLeft, ArrowRight, ShieldCheck
} from "lucide-react";
import { toast } from "sonner";
import { useCartContext } from "@/contexts/CartContext";
import { useAuth } from "@/hooks/useAuth";
import { useOrders, generateOrderNumber, calculateEstimatedDelivery, type Order, type OrderAddress } from "@/hooks/useOrders";
import logo from "@/assets/logo.jpg";

const savedAddresses = [
  { id: 1, label: "Home", firstName: "Kofi", lastName: "Dwomoh", phone: "+233 24 123 4567", line1: "14 Osu Badu Street", line2: "Apt 3B", city: "Accra", region: "Greater Accra", country: "Ghana", postal: "GA-123-4567", email: "kofi@dwomohvogue.com" },
  { id: 2, label: "Office", firstName: "Kofi", lastName: "Dwomoh", phone: "+233 24 123 4567", line1: "Dwomoh Vogue HQ, Ring Road Central", line2: "", city: "Accra", region: "Greater Accra", country: "Ghana", postal: "GA-234-5678", email: "kofi@dwomohvogue.com" },
];

const deliveryMethods = [
  { id: "standard", icon: Truck, label: "Standard Delivery", time: "3–5 business days", price: 0, priceLabel: "Free" },
  { id: "express", icon: Zap, label: "Express Delivery", time: "1–2 business days", price: 30, priceLabel: "GH₵30" },
  { id: "pickup", icon: MapPin, label: "Pick-up in Accra", time: "Pick up from our Accra store", price: 0, priceLabel: "Free" },
];

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", desc: "Your card details are encrypted.", icon: CreditCard },
  { id: "mtn", label: "MTN Mobile Money", desc: "You will receive a prompt on your phone.", icon: Smartphone },
  { id: "vodafone", label: "Vodafone Cash", desc: "You will receive a prompt on your phone.", icon: Smartphone },
  { id: "paypal", label: "PayPal", desc: "You will be redirected to PayPal.", icon: CreditCard },
  { id: "applepay", label: "Apple Pay / Google Pay", desc: "Complete payment using your device.", icon: Smartphone },
];

const emptyAddress: OrderAddress & { firstName: string; lastName: string } = {
  firstName: "", lastName: "", email: "", phone: "", line1: "", line2: "", city: "", region: "", country: "Ghana", postal: "",
};

const Checkout = () => {
  const { cartItems, clearCart, cartCount } = useCartContext();
  const { isLoggedIn, user, firstName } = useAuth();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isGuest = searchParams.get("guest") === "true";

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);

  // Step 1
  const [selectedSavedAddr, setSelectedSavedAddr] = useState<number | null>(null);
  const [address, setAddress] = useState({ ...emptyAddress });
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shakeFields, setShakeFields] = useState<string[]>([]);

  // Step 2
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [momoPhone, setMomoPhone] = useState("");

  // Step 4
  const [orderNumber, setOrderNumber] = useState("");
  const [orderDate, setOrderDate] = useState("");
  const [estimatedDelivery, setEstimatedDelivery] = useState("");
  const [copied, setCopied] = useState(false);
  const confettiFired = useRef(false);

  const [loading, setLoading] = useState(false);

  // Redirect if cart empty and not on confirmation
  useEffect(() => {
    if (cartItems.length === 0 && step !== 4) {
      navigate("/cart");
    }
  }, [cartItems.length, step, navigate]);

  // Pre-fill from auth
  useEffect(() => {
    if (isLoggedIn && user && !isGuest) {
      const names = user.name.split(" ");
      setAddress((a) => ({
        ...a,
        firstName: names[0] || "",
        lastName: names.slice(1).join(" ") || "",
        email: user.email,
      }));
    }
  }, [isLoggedIn, user, isGuest]);

  const handleSelectSaved = (id: number) => {
    const addr = savedAddresses.find((a) => a.id === id);
    if (!addr) return;
    setSelectedSavedAddr(id);
    setAddress({
      firstName: addr.firstName,
      lastName: addr.lastName,
      email: addr.email,
      phone: addr.phone,
      line1: addr.line1,
      line2: addr.line2,
      city: addr.city,
      region: addr.region,
      country: addr.country,
      postal: addr.postal,
    });
  };

  const shippingCost = deliveryMethods.find((d) => d.id === deliveryMethod)?.price || 0;
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + shippingCost;

  const goForward = () => { setDirection(1); setStep((s) => s + 1); };
  const goBack = () => { setDirection(-1); setStep((s) => s - 1); };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    const shake: string[] = [];
    if (!address.firstName.trim()) { errs.firstName = "Required"; shake.push("firstName"); }
    if (!address.lastName.trim()) { errs.lastName = "Required"; shake.push("lastName"); }
    if (!address.email.includes("@") || !address.email.includes(".")) { errs.email = "Invalid email"; shake.push("email"); }
    if (address.phone.replace(/\D/g, "").length < 10) { errs.phone = "At least 10 digits"; shake.push("phone"); }
    if (!address.line1.trim()) { errs.line1 = "Required"; shake.push("line1"); }
    if (!address.city.trim()) { errs.city = "Required"; shake.push("city"); }
    if (!address.region.trim()) { errs.region = "Required"; shake.push("region"); }
    if (!address.country.trim()) { errs.country = "Required"; shake.push("country"); }
    setErrors(errs);
    setShakeFields(shake);
    setTimeout(() => setShakeFields([]), 500);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    const shake: string[] = [];
    if (paymentMethod === "card") {
      if (cardNumber.replace(/\s/g, "").length < 16) { errs.cardNumber = "Invalid"; shake.push("cardNumber"); }
      if (!cardExpiry.trim()) { errs.cardExpiry = "Required"; shake.push("cardExpiry"); }
      if (cardCvv.length < 3) { errs.cardCvv = "Required"; shake.push("cardCvv"); }
      if (!cardName.trim()) { errs.cardName = "Required"; shake.push("cardName"); }
    }
    if ((paymentMethod === "mtn" || paymentMethod === "vodafone") && momoPhone.replace(/\D/g, "").length < 10) {
      errs.momoPhone = "At least 10 digits"; shake.push("momoPhone");
    }
    setErrors(errs);
    setShakeFields(shake);
    setTimeout(() => setShakeFields([]), 500);
    return Object.keys(errs).length === 0;
  };

  const handleContinueStep1 = () => {
    if (!validateStep1()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); goForward(); }, 400);
  };

  const handleContinueStep2 = () => {
    if (!validateStep2()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); goForward(); }, 400);
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      const num = generateOrderNumber();
      const estDel = calculateEstimatedDelivery(deliveryMethod as any);
      const order: Order = {
        orderId: Date.now().toString(),
        orderNumber: num,
        date: new Date().toISOString(),
        items: [...cartItems],
        subtotal,
        discount: 0,
        shipping: shippingCost,
        total,
        shippingAddress: address,
        deliveryMethod: deliveryMethod as "standard" | "express" | "pickup",
        paymentMethod,
        estimatedDelivery: estDel,
        status: "processing",
      };
      addOrder(order);
      setOrderNumber(num);
      setOrderDate(new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
      setEstimatedDelivery(new Date(estDel).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }));
      clearCart();
      setLoading(false);
      goForward();
    }, 1500);
  };

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(.{4})/g, "$1 ").trim();
  };

  const cardType = cardNumber.startsWith("4") ? "Visa" : cardNumber.startsWith("5") ? "Mastercard" : null;

  const renderInput = (
    name: string, label: string, value: string,
    onChange: (v: string) => void, opts?: { type?: string; full?: boolean; placeholder?: string }
  ) => (
    <motion.div
      animate={shakeFields.includes(name) ? { x: [-6, 6, -6, 6, 0] } : {}}
      className={opts?.full ? "col-span-full" : ""}
    >
      <label className="block text-xs font-body font-medium text-muted-foreground mb-1">{label}</label>
      <input
        type={opts?.type || "text"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={opts?.placeholder}
        className={`w-full px-4 py-2.5 border rounded-lg text-sm font-body bg-background focus:outline-none focus:ring-2 focus:ring-gold transition-all ${errors[name] ? "border-destructive" : "border-border"}`}
      />
      <AnimatePresence>
        {errors[name] && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-destructive mt-0.5 font-body"
          >
            {errors[name]}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );

  const steps = [
    { num: 1, label: "Shipping" },
    { num: 2, label: "Payment" },
    { num: 3, label: "Review" },
    { num: 4, label: "Confirmation" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead title="Checkout | Dwomoh Vogue" description="Complete your order securely." url="/checkout" noindex />
      {/* Simplified Header */}
      <header className="border-b border-border bg-card">
        <div className="section-padding flex items-center justify-between py-3">
          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              if (window.confirm("Are you sure you want to leave checkout? Your progress will be saved.")) {
                navigate("/");
              }
            }}
          >
            <img src={logo} alt="Dwomoh Vogue" className="h-9 w-auto" />
          </Link>
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
            <Lock size={14} />
            <span>Secure Checkout</span>
          </div>
          <div className="w-9" /> {/* spacer */}
        </div>
      </header>

      <div className="section-padding max-w-5xl mx-auto py-8">
        {/* Step Progress */}
        {step < 4 && (
          <div className="flex items-center justify-center mb-10">
            {steps.map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className="relative w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold">
                    {step > s.num ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#2D7A46" }}
                      >
                        <motion.svg width="16" height="16" viewBox="0 0 16 16">
                          <motion.path
                            d="M3 8l3.5 3.5L13 5"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.svg>
                      </motion.div>
                    ) : step === s.num ? (
                      <motion.div
                        layoutId="checkout-active-step"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-primary font-bold"
                      >
                        {s.num}
                      </motion.div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                        {s.num}
                      </div>
                    )}
                  </div>
                  <span className={`text-xs font-body mt-1 ${step >= s.num ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-12 md:w-20 h-0.5 mx-2 rounded-full overflow-hidden bg-border mt-[-16px]">
                    <motion.div
                      animate={{ width: step > s.num ? "100%" : "0%" }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-gold"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form Area */}
          <div className={step === 4 ? "lg:col-span-5" : "lg:col-span-3"}>
            <AnimatePresence mode="wait" custom={direction}>
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ x: direction * 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction * -60, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-heading text-xl font-bold mb-6">Shipping Details</h2>

                  {/* Saved Addresses */}
                  {isLoggedIn && !isGuest && (
                    <div className="mb-6">
                      <p className="text-sm font-body font-medium text-muted-foreground mb-3">Saved Addresses</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {savedAddresses.map((addr) => (
                          <motion.button
                            key={addr.id}
                            layout
                            onClick={() => handleSelectSaved(addr.id)}
                            className={`text-left p-4 rounded-lg border-2 transition-colors ${selectedSavedAddr === addr.id ? "border-gold bg-gold/5" : "border-border hover:border-gold/40"}`}
                          >
                            <p className="font-body font-bold text-sm">{addr.label}</p>
                            <p className="text-xs text-muted-foreground font-body mt-1">{addr.line1}</p>
                            <p className="text-xs text-muted-foreground font-body">{addr.city}, {addr.region}</p>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                    className="grid grid-cols-2 gap-4"
                  >
                    {renderInput("firstName", "First Name", address.firstName, (v) => setAddress({ ...address, firstName: v }))}
                    {renderInput("lastName", "Last Name", address.lastName, (v) => setAddress({ ...address, lastName: v }))}
                    {renderInput("email", "Email Address", address.email, (v) => setAddress({ ...address, email: v }), { type: "email" })}
                    {renderInput("phone", "Phone Number", address.phone, (v) => setAddress({ ...address, phone: v }), { type: "tel" })}
                    {renderInput("line1", "Address Line 1", address.line1, (v) => setAddress({ ...address, line1: v }), { full: true })}
                    {renderInput("line2", "Address Line 2 (optional)", address.line2, (v) => setAddress({ ...address, line2: v }), { full: true })}
                    {renderInput("city", "City", address.city, (v) => setAddress({ ...address, city: v }))}
                    {renderInput("region", "Region / State", address.region, (v) => setAddress({ ...address, region: v }))}
                    {renderInput("postal", "Postal Code", address.postal, (v) => setAddress({ ...address, postal: v }))}
                    <div>
                      <label className="block text-xs font-body font-medium text-muted-foreground mb-1">Country</label>
                      <select
                        value={address.country}
                        onChange={(e) => setAddress({ ...address, country: e.target.value })}
                        className="w-full px-4 py-2.5 border border-border rounded-lg text-sm font-body bg-background focus:outline-none focus:ring-2 focus:ring-gold"
                      >
                        <option>Ghana</option>
                        <option>Nigeria</option>
                        <option>Kenya</option>
                        <option>South Africa</option>
                        <option>United Kingdom</option>
                        <option>United States</option>
                      </select>
                    </div>
                  </motion.div>

                  <div className="mt-6">
                    <label className="block text-xs font-body font-medium text-muted-foreground mb-1">Delivery Notes (optional)</label>
                    <textarea
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      rows={2}
                      className="w-full px-4 py-2.5 border border-border rounded-lg text-sm font-body bg-background focus:outline-none focus:ring-2 focus:ring-gold resize-none"
                    />
                  </div>

                  {/* Delivery Method */}
                  <div className="mt-8">
                    <h3 className="font-body font-medium text-sm text-muted-foreground mb-3">Delivery Method</h3>
                    <div className="space-y-3">
                      {deliveryMethods.map((dm) => (
                        <motion.button
                          key={dm.id}
                          layout
                          onClick={() => setDeliveryMethod(dm.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 text-left transition-colors ${deliveryMethod === dm.id ? "border-gold bg-gold/5 border-l-[3px]" : "border-border hover:border-gold/40"}`}
                        >
                          <dm.icon size={20} className={deliveryMethod === dm.id ? "text-gold" : "text-muted-foreground"} />
                          <div className="flex-1">
                            <p className="font-body font-medium text-sm">{dm.label}</p>
                            <p className="text-xs text-muted-foreground font-body">{dm.time}</p>
                          </div>
                          <span className={`text-sm font-bold font-body ${dm.price === 0 ? "text-[#2D7A46]" : ""}`}>
                            {dm.priceLabel}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleContinueStep1}
                    disabled={loading}
                    className="shimmer-button w-full py-3.5 text-sm font-bold mt-8 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
                    ) : (
                      <>Continue to Payment <ArrowRight size={16} /></>
                    )}
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ x: direction * 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction * -60, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-heading text-xl font-bold mb-6">Payment Method</h2>

                  <div className="space-y-3">
                    {paymentMethods.map((pm) => (
                      <motion.div key={pm.id} layout>
                        <button
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`w-full flex items-center gap-4 p-4 rounded-lg border-2 text-left transition-colors ${paymentMethod === pm.id ? "border-gold bg-gold/5" : "border-border hover:border-gold/40"}`}
                        >
                          <pm.icon size={20} className={paymentMethod === pm.id ? "text-gold" : "text-muted-foreground"} />
                          <div>
                            <p className="font-body font-medium text-sm">{pm.label}</p>
                            <p className="text-xs text-muted-foreground font-body">{pm.desc}</p>
                          </div>
                        </button>

                        <AnimatePresence>
                          {paymentMethod === pm.id && pm.id === "card" && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="grid grid-cols-2 gap-3 p-4 bg-muted/50 rounded-b-lg">
                                <div className="col-span-full">
                                  <label className="block text-xs font-body font-medium text-muted-foreground mb-1">
                                    Card Number {cardType && <span className="text-gold ml-1">{cardType}</span>}
                                  </label>
                                  <motion.input
                                    animate={shakeFields.includes("cardNumber") ? { x: [-6, 6, -6, 6, 0] } : {}}
                                    value={cardNumber}
                                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                                    placeholder="1234 5678 9012 3456"
                                    className={`w-full px-4 py-2.5 border rounded-lg text-sm font-body bg-background focus:outline-none focus:ring-2 focus:ring-gold ${errors.cardNumber ? "border-destructive" : "border-border"}`}
                                  />
                                </div>
                                {renderInput("cardName", "Name on Card", cardName, setCardName, { full: true })}
                                {renderInput("cardExpiry", "Expiry (MM/YY)", cardExpiry, setCardExpiry)}
                                {renderInput("cardCvv", "CVV", cardCvv, (v) => setCardCvv(v.replace(/\D/g, "").slice(0, 4)), { type: "password" })}
                              </div>
                            </motion.div>
                          )}
                          {paymentMethod === pm.id && (pm.id === "mtn" || pm.id === "vodafone") && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="p-4 bg-muted/50 rounded-b-lg">
                                {renderInput("momoPhone", "Phone Number", momoPhone, setMomoPhone, { type: "tel", full: true })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-8">
                    <button onClick={goBack} className="flex items-center gap-2 px-6 py-3 border border-border rounded-pill text-sm font-medium hover:bg-muted transition-colors">
                      <ArrowLeft size={16} /> Back to Shipping
                    </button>
                    <button
                      onClick={handleContinueStep2}
                      disabled={loading}
                      className="shimmer-button flex-1 py-3 text-sm font-bold flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
                      ) : (
                        <>Continue to Review <ArrowRight size={16} /></>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ x: direction * 60, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: direction * -60, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="font-heading text-xl font-bold mb-2">Review Your Order</h2>
                  <p className="text-sm text-muted-foreground font-body mb-6">Please check everything looks correct before placing your order.</p>

                  <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
                    className="space-y-6"
                  >
                    {/* Items */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-body font-bold text-sm">Items ({cartCount})</h4>
                        <button onClick={() => { setDirection(-1); setStep(1); }} className="text-xs text-gold font-body hover:underline">Edit</button>
                      </div>
                      {cartItems.map((item) => (
                        <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center gap-3 py-2">
                          <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover bg-muted" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-body font-medium truncate">{item.name}</p>
                            <p className="text-xs text-muted-foreground font-body">Size: UK {item.size} · Qty: {item.quantity}</p>
                          </div>
                          <span className="text-sm font-bold font-body">GH₵{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </motion.div>

                    {/* Shipping */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-body font-bold text-sm">Shipping Address</h4>
                        <button onClick={() => { setDirection(-1); setStep(1); }} className="text-xs text-gold font-body hover:underline">Edit</button>
                      </div>
                      <p className="text-sm font-body">{address.firstName} {address.lastName}</p>
                      <p className="text-xs text-muted-foreground font-body">{address.line1}{address.line2 ? `, ${address.line2}` : ""}</p>
                      <p className="text-xs text-muted-foreground font-body">{address.city}, {address.region}, {address.country}</p>
                      <p className="text-xs text-muted-foreground font-body mt-1">{deliveryMethods.find((d) => d.id === deliveryMethod)?.label} — {deliveryMethods.find((d) => d.id === deliveryMethod)?.time}</p>
                    </motion.div>

                    {/* Payment */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} className="bg-muted/50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-body font-bold text-sm">Payment Method</h4>
                        <button onClick={() => { setDirection(-1); setStep(2); }} className="text-xs text-gold font-body hover:underline">Edit</button>
                      </div>
                      <p className="text-sm font-body">
                        {paymentMethods.find((p) => p.id === paymentMethod)?.label}
                        {paymentMethod === "card" && cardNumber && ` — •••• ${cardNumber.replace(/\s/g, "").slice(-4)}`}
                        {(paymentMethod === "mtn" || paymentMethod === "vodafone") && momoPhone && ` — •••• ${momoPhone.slice(-4)}`}
                      </p>
                    </motion.div>

                    {/* Price Breakdown */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} className="bg-muted/50 rounded-lg p-4 space-y-2 font-body text-sm">
                      <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>GH₵{subtotal}</span></div>
                      <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shippingCost === 0 ? <span className="text-[#2D7A46]">Free</span> : `GH₵${shippingCost}`}</span></div>
                      <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                        <span>Total</span><span className="text-gold">GH₵{total}</span>
                      </div>
                    </motion.div>
                  </motion.div>

                  <div className="flex gap-3 mt-8">
                    <button onClick={goBack} className="flex items-center gap-2 px-6 py-3 border border-border rounded-pill text-sm font-medium hover:bg-muted transition-colors">
                      <ArrowLeft size={16} /> Back to Payment
                    </button>
                    <button
                      onClick={handlePlaceOrder}
                      disabled={loading}
                      className="shimmer-button flex-1 py-3.5 text-sm font-bold flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
                      ) : (
                        "Place Order"
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8"
                >
                  {/* Checkmark */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                    className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6"
                    style={{ backgroundColor: "#2D7A46" }}
                  >
                    <motion.svg width="32" height="32" viewBox="0 0 32 32">
                      <motion.path
                        d="M8 16l5.5 5.5L24 11"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                      />
                    </motion.svg>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, filter: "blur(10px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="font-heading text-3xl md:text-4xl font-bold mb-2"
                  >
                    Thank you, {firstName || address.firstName}!
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-muted-foreground font-body mb-6"
                  >
                    Your order has been placed successfully.
                  </motion.p>

                  {/* Order Number */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="inline-flex items-center gap-3 bg-muted px-6 py-3 rounded-lg mb-4"
                  >
                    <div>
                      <p className="text-xs text-muted-foreground font-body">Order Number</p>
                      <p className="font-heading font-bold text-lg">{orderNumber}</p>
                    </div>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(orderNumber);
                        setCopied(true);
                        toast.success("Order number copied!");
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="p-2 hover:bg-border rounded-lg transition-colors"
                    >
                      {copied ? <Check size={16} className="text-[#2D7A46]" /> : <Copy size={16} className="text-muted-foreground" />}
                    </button>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, filter: "blur(6px)" }}
                    animate={{ opacity: 1, filter: "blur(0px)" }}
                    transition={{ delay: 0.8 }}
                    className="text-sm font-body text-muted-foreground mb-2"
                  >
                    Estimated delivery: <span className="font-bold text-foreground">{estimatedDelivery}</span>
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-xs text-muted-foreground font-body mb-8"
                  >
                    A confirmation has been sent to {address.email}.
                  </motion.p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => toast("Order tracking coming soon!")}
                      className="moving-border px-8 py-3 text-sm font-bold bg-card"
                    >
                      Track Your Order
                    </button>
                    <Link to="/shop" className="shimmer-button px-8 py-3 text-sm font-bold text-center">
                      Continue Shopping
                    </Link>
                  </div>

                  {/* Guest prompt */}
                  {isGuest && (
                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.2 }}
                      className="mt-10 bg-muted rounded-xl p-6 max-w-sm mx-auto"
                    >
                      <p className="font-body font-medium text-sm mb-2">Save your order history</p>
                      <p className="text-xs text-muted-foreground font-body mb-4">Create a free account to track your orders and enjoy faster checkout.</p>
                      <Link to="/signup" className="shimmer-button px-6 py-2.5 text-sm font-bold inline-block">
                        Create Account
                      </Link>
                    </motion.div>
                  )}

                  {/* Share */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.4 }}
                    className="mt-8"
                  >
                    <p className="text-xs text-muted-foreground font-body mb-2">Share your find!</p>
                    <div className="flex justify-center gap-3">
                      {["Instagram", "Twitter", "WhatsApp"].map((s) => (
                        <button key={s} onClick={() => toast(`${s} sharing coming soon!`)} className="text-xs px-3 py-1.5 border border-border rounded-pill hover:bg-muted transition-colors font-body">
                          {s}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          {step < 4 && (
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-xl p-5 lg:sticky lg:top-8">
                <h3 className="font-heading text-lg font-bold mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4">
                  {cartItems.map((item) => (
                    <div key={`${item.id}-${item.size}-${item.color}`} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-muted" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-body font-medium truncate">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground font-body">UK {item.size} · x{item.quantity}</p>
                      </div>
                      <span className="text-xs font-bold font-body">GH₵{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border pt-3 space-y-2 font-body text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>GH₵{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span>{shippingCost === 0 ? <span className="text-[#2D7A46]">Free</span> : `GH₵${shippingCost}`}</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold text-base">
                    <span>Total</span>
                    <span className="text-gold">GH₵{total}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Checkout;
