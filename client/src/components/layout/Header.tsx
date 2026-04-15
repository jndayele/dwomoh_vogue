import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Heart, ShoppingBag, Search, Menu, X, User, ChevronDown, LogOut, Package, Star, Home, ShoppingCart, Tag, MapPin, Info, Phone } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { useCartContext } from "@/contexts/CartContext";
import logo from "@/assets/logo.jpg";

const navLinks = [
  { label: "Home", href: "/", icon: Home },
  { label: "Shop", href: "/shop", icon: ShoppingCart },
  { label: "Men", href: "/shop/men", icon: User, mega: true, items: [
    { name: "Crisscross", href: "/shop/men/crosscross" }, { name: "Easywear", href: "/shop/men/loafers" },
    { name: "Ahenema", href: "/shop/men/ahenema" }, { name: "Ghana Made Birkens", href: "/shop/men/birkens" },
  ]},
  { label: "Ladies", href: "/shop/women", icon: Heart, mega: true, items: [
    { name: "Heels", href: "/shop/women/heels" }, { name: "Flats", href: "/shop/women/flats" },
    { name: "Sandals", href: "/shop/women/sandals" }, { name: "Sneakers", href: "/shop/women/sneakers" },
  ]},
  { label: "Sale", href: "/shop/sale", sale: true, icon: Tag },
  { label: "Track Order", href: "/track-order", icon: MapPin },
  { label: "About Us", href: "/about", icon: Info },
];

const Header = () => {
  const { user, isLoggedIn, firstName, logout } = useAuth();
  const { cartCount, wishlistCount } = useCartContext();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [openMega, setOpenMega] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const avatarRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const headerPadding = useTransform(scrollY, [0, 60], [16, 8]);
  const headerShadow = useTransform(scrollY, [0, 60], ["0 0 0 rgba(0,0,0,0)", "0 2px 20px rgba(0,0,0,0.08)"]);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
        setAvatarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    setAvatarOpen(false);
    navigate("/");
  };

  const handleNavClick = (label: string, href: string) => {
    setActiveNav(label);
    if (href !== "#") navigate(href);
    else {
      import("sonner").then(({ toast }) => toast("This page is coming soon — stay tuned!"));
    }
  };

  const currentUnderline = hoveredNav || activeNav;

  return (
    <>
      <motion.header
        style={{
          paddingTop: headerPadding,
          paddingBottom: headerPadding,
          boxShadow: headerShadow,
        }}
        className="sticky top-0 z-50 bg-card border-b border-border"
      >
        <div className="section-padding flex items-center justify-between gap-4">
          {/* Logo + Brand name */}
          <Link to="/" className="shrink-0 flex items-center gap-2.5">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={logo}
              alt="Dwomoh Vogue"
              className="h-10 md:h-12 w-auto"
            />
            <span className="font-heading font-bold text-base md:text-lg tracking-wide hidden sm:block">
              DWOMOH VOGUE
            </span>
          </Link>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 relative">
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-40"
                  onClick={() => setSearchOpen(false)}
                />
              )}
            </AnimatePresence>
            <motion.div layout className={`relative z-50 w-full ${searchOpen ? "max-w-2xl" : ""}`}>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  ref={searchRef}
                  onFocus={() => setSearchOpen(true)}
                  onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                  placeholder="Search shoes, styles, brands..."
                  className="w-full pl-9 pr-4 py-2 rounded-pill bg-muted border border-border text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold transition-all"
                />
              </div>
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-card rounded-lg shadow-card-hover border border-border p-3"
                  >
                    {[
                      { name: "Crosscross Slide", price: "GH₵280" },
                      { name: "Accra Sneaker", price: "GH₵420" },
                      { name: "Ahenema Classic", price: "GH₵240" },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted cursor-pointer">
                        <div className="w-10 h-10 bg-muted rounded-md" />
                        <div>
                          <p className="text-sm font-medium">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link to="/account?tab=wishlist" className="relative p-2 hover:bg-muted rounded-full transition-colors" aria-label="View wishlist">
              <Heart size={20} />
              {wishlistCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-gold-foreground text-[10px] rounded-full flex items-center justify-center font-bold"
                >
                  {wishlistCount}
                </motion.span>
              )}
            </Link>
            <Link to="/cart" className="relative p-2 hover:bg-muted rounded-full transition-colors" aria-label="View cart">
              <ShoppingBag size={20} />
              <span className="sr-only">{cartCount} items in cart</span>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-gold-foreground text-[10px] rounded-full flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <AnimatePresence mode="wait">
              {isLoggedIn ? (
                <motion.div
                  key="logged-in"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="hidden md:flex items-center gap-2 relative"
                  ref={avatarRef}
                >
                  <button onClick={() => setAvatarOpen(!avatarOpen)} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
                      <span className="text-gold-foreground font-bold text-sm">{firstName[0]}</span>
                    </div>
                    <span className="gold-gradient-text text-sm font-medium">Welcome, {firstName}</span>
                    <ChevronDown size={14} className="text-muted-foreground" />
                  </button>

                  <AnimatePresence>
                    {avatarOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute top-full right-0 mt-2 w-56 bg-card rounded-lg shadow-card-hover border border-border overflow-hidden z-50"
                      >
                        {[
                          { icon: User, label: "My Account", href: "/account" },
                          { icon: Package, label: "My Orders", href: "/account?tab=orders" },
                          { icon: Heart, label: "Wishlist", href: "/account?tab=wishlist" },
                          { icon: Star, label: "Loyalty Points", href: "/account?tab=loyalty" },
                        ].map(({ icon: Icon, label, href }) => (
                          <Link
                            key={label}
                            to={href}
                            onClick={() => setAvatarOpen(false)}
                            className="w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-muted transition-colors"
                          >
                            <Icon size={16} />
                            {label}
                          </Link>
                        ))}
                        <div className="border-t border-border" />
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm text-destructive hover:bg-muted transition-colors"
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                <motion.div
                  key="logged-out"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="hidden md:block"
                >
                  <Link
                    to="/login"
                    className="px-4 py-2 border border-gold text-gold rounded-pill text-sm font-medium hover:bg-gold hover:text-gold-foreground transition-all"
                  >
                    Login
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile menu button */}
            <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}>
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}>
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex section-padding items-center gap-1 pb-2">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => {
                setHoveredNav(link.label);
                if (link.mega) setOpenMega(link.label);
              }}
              onMouseLeave={() => {
                setHoveredNav(null);
                setOpenMega(null);
              }}
            >
              <button
                onClick={() => handleNavClick(link.label, link.href)}
                className={`relative px-3 py-2 text-sm font-body font-medium transition-colors ${
                  link.sale ? "text-destructive" : "text-foreground/80 hover:text-foreground"
                }`}
              >
                {link.label}
                {link.sale && <span className="ml-1 inline-block w-2 h-2 bg-destructive rounded-full" />}
                {link.mega && <ChevronDown size={12} className="inline ml-1" />}
                {currentUnderline === link.label && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>

              <AnimatePresence>
                {openMega === link.label && link.mega && (
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    className="absolute left-0 top-full mt-1 bg-card rounded-lg shadow-card-hover border border-border p-6 min-w-[400px] z-50"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {link.items?.map((item) => (
                        <Link
                          key={typeof item === 'string' ? item : item.name}
                          to={typeof item === 'string' ? '#' : item.href}
                          onClick={() => setOpenMega(null)}
                          className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-muted transition-colors"
                        >
                          <div className="w-16 h-16 bg-muted rounded-lg" />
                          <span className="text-sm font-medium">{typeof item === 'string' ? item : item.name}</span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-border text-right">
                      <Link to={link.href} onClick={() => setOpenMega(null)} className="text-sm text-gold font-medium hover:underline">
                        View All {link.label} →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </motion.header>

      {/* Mobile Drawer - AG Footwear style: left slide-in, clean layout with icons */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[59] bg-foreground/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 z-[60] w-[80%] max-w-[300px] bg-card shadow-2xl flex flex-col"
            >
              {/* Mobile menu header */}
              <div className="flex items-center justify-between p-5 border-b border-border">
                <div className="flex items-center gap-2">
                  <img src={logo} alt="Dwomoh Vogue" className="h-9 w-auto" />
                  <span className="font-heading font-bold text-sm tracking-wide">DWOMOH VOGUE</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="w-9 h-9 rounded-full bg-muted flex items-center justify-center">
                  <X size={18} />
                </button>
              </div>

              {/* Nav links with icons */}
              <div className="flex-1 overflow-y-auto py-2">
                {navLinks.map((link, idx) => {
                  const IconComp = link.icon || Home;
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      {link.mega ? (
                        <div>
                          <button
                            onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}
                            className={`w-full flex items-center justify-between px-5 py-3.5 text-sm font-heading font-medium transition-colors hover:bg-muted ${
                              link.sale ? "text-destructive" : ""
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <IconComp size={18} className="text-muted-foreground" />
                              {link.label}
                            </span>
                            <motion.div animate={{ rotate: mobileExpanded === link.label ? 180 : 0 }}>
                              <ChevronDown size={14} className="text-muted-foreground" />
                            </motion.div>
                          </button>
                          <AnimatePresence>
                            {mobileExpanded === link.label && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden bg-muted/30"
                              >
                                <div className="py-1">
                                  {link.items?.map((item) => (
                                    <Link
                                      key={typeof item === 'string' ? item : item.name}
                                      to={typeof item === 'string' ? '#' : item.href}
                                      onClick={() => setMobileOpen(false)}
                                      className="block px-5 pl-12 py-2.5 text-sm font-body text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                    >
                                      {typeof item === 'string' ? item : item.name}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            handleNavClick(link.label, link.href);
                            setMobileOpen(false);
                          }}
                          className={`w-full text-left flex items-center gap-3 px-5 py-3.5 text-sm font-heading font-medium transition-colors hover:bg-muted ${
                            link.sale ? "text-destructive" : ""
                          } ${activeNav === link.label ? "text-gold bg-muted" : ""}`}
                        >
                          <IconComp size={18} className={activeNav === link.label ? "text-gold" : "text-muted-foreground"} />
                          {link.label}
                          {link.sale && <span className="w-2 h-2 bg-destructive rounded-full" />}
                        </button>
                      )}
                    </motion.div>
                  );
                })}

                {/* Contact link */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navLinks.length * 0.04 }}
                >
                  <button
                    onClick={() => { navigate("/contact"); setMobileOpen(false); }}
                    className="w-full text-left flex items-center gap-3 px-5 py-3.5 text-sm font-heading font-medium transition-colors hover:bg-muted"
                  >
                    <Phone size={18} className="text-muted-foreground" />
                    Contact
                  </button>
                </motion.div>
              </div>

              {/* Bottom section */}
              <div className="border-t border-border p-5 space-y-3">
                {isLoggedIn ? (
                  <>
                    <div className="flex items-center gap-3 pb-3">
                      <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                        <span className="text-gold-foreground font-bold">{firstName[0]}</span>
                      </div>
                      <div>
                        <p className="font-heading font-bold text-sm">Welcome, {firstName}</p>
                        <p className="text-xs text-muted-foreground font-body">{user?.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link
                        to="/account"
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 text-center py-2.5 rounded-pill border border-border text-sm font-medium hover:bg-muted transition-colors"
                      >
                        Account
                      </Link>
                      <button
                        onClick={() => { handleLogout(); setMobileOpen(false); }}
                        className="flex-1 py-2.5 rounded-pill border border-destructive text-destructive text-sm font-medium hover:bg-destructive hover:text-destructive-foreground transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full text-center shimmer-button py-3 text-sm font-bold rounded-pill"
                  >
                    Login / Sign Up
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
