import { useState, useEffect, useMemo } from "react";
import SEOHead from "@/components/SEOHead";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, LayoutGrid, List, ChevronDown, ChevronRight, Star } from "lucide-react";
import { products, filterCategories, colorSwatches, type Product } from "@/data/products";
import ProductCard from "@/components/ProductCard";

interface FilterState {
  category: string | null;
  genders: string[];
  sizes: number[];
  colors: string[];
  brands: string[];
  priceRange: [number, number];
  minRating: number | null;
  width: string | null;
}

const defaultFilters: FilterState = {
  category: null,
  genders: [],
  sizes: [],
  colors: [],
  brands: [],
  priceRange: [0, 600],
  minRating: null,
  width: null,
};

const brandOptions = ["Crosscross", "Easywears", "Ahenema", "Ghana Made Birkens"];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Best Rated" },
  { value: "reviews", label: "Most Reviews" },
];

const allSizes = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

function getRoutePreset(
  gender?: string,
  category?: string,
  subroute?: string
): Partial<FilterState> & { heading: string; breadcrumb: string[] } {
  if (subroute === "new-arrivals") return { heading: "New Arrivals", breadcrumb: ["Home", "Shop", "New Arrivals"] };
  if (subroute === "best-sellers") return { heading: "Best Sellers", breadcrumb: ["Home", "Shop", "Best Sellers"] };
  if (subroute === "sale") return { heading: "Sale", breadcrumb: ["Home", "Shop", "Sale"] };
  if (gender) {
    const g = gender.charAt(0).toUpperCase() + gender.slice(1);
    if (category) {
      const c = category.charAt(0).toUpperCase() + category.slice(1);
      return { genders: [g], category: c, heading: `${g}'s ${c}`, breadcrumb: ["Home", g, c] };
    }
    return { genders: [g], heading: `${g}'s Shoes`, breadcrumb: ["Home", "Shop", g] };
  }
  return { heading: "All Shoes", breadcrumb: ["Home", "Shop"] };
}

function filterProducts(all: Product[], filters: FilterState, subroute?: string): Product[] {
  return all.filter((p) => {
    if (subroute === "new-arrivals" && p.badge !== "NEW") return false;
    if (subroute === "best-sellers" && p.badge !== "BEST SELLER") return false;
    if (subroute === "sale" && !p.originalPrice) return false;
    if (filters.category && p.category.toLowerCase() !== filters.category.toLowerCase()) return false;
    if (filters.genders.length > 0 && !filters.genders.includes(p.gender)) return false;
    if (filters.sizes.length > 0 && !filters.sizes.some((s) => p.sizes.includes(s))) return false;
    if (filters.colors.length > 0 && !filters.colors.some((c) => p.colors.includes(c))) return false;
    if (filters.brands.length > 0 && !filters.brands.some((b) => p.name.toLowerCase().includes(b.toLowerCase()))) return false;
    if (p.price < filters.priceRange[0] || p.price > filters.priceRange[1]) return false;
    if (filters.minRating && p.rating < filters.minRating) return false;
    return true;
  });
}

function sortProducts(list: Product[], sort: string): Product[] {
  const sorted = [...list];
  switch (sort) {
    case "newest": return sorted.sort((a, b) => b.id - a.id);
    case "price-asc": return sorted.sort((a, b) => a.price - b.price);
    case "price-desc": return sorted.sort((a, b) => b.price - a.price);
    case "rating": return sorted.sort((a, b) => b.rating - a.rating);
    case "reviews": return sorted.sort((a, b) => b.reviews - a.reviews);
    default: return sorted;
  }
}

const Shop = () => {
  const { gender, category, subroute } = useParams<{ gender?: string; category?: string; subroute?: string }>();
  const [searchParams] = useSearchParams();
  const chipCategory = searchParams.get("category");

  const preset = useMemo(() => getRoutePreset(gender, category, subroute), [gender, category, subroute]);

  const [filters, setFilters] = useState<FilterState>(() => ({
    ...defaultFilters,
    ...("genders" in preset ? { genders: preset.genders! } : {}),
    ...("category" in preset && preset.category ? { category: preset.category } : {}),
    ...(chipCategory ? { category: chipCategory } : {}),
  }));

  const [sort, setSort] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [loading, setLoading] = useState(true);
  const [showCount, setShowCount] = useState(12);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [openSections, setOpenSections] = useState<string[]>(["Category"]);

  // Reset on route change
  useEffect(() => {
    const newPreset = getRoutePreset(gender, category, subroute);
    setFilters({
      ...defaultFilters,
      ...("genders" in newPreset ? { genders: newPreset.genders! } : {}),
      ...("category" in newPreset && newPreset.category ? { category: newPreset.category } : {}),
      ...(chipCategory ? { category: chipCategory } : {}),
    });
    setShowCount(12);
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [gender, category, subroute, chipCategory]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const filtered = useMemo(() => sortProducts(filterProducts(products, filters, subroute), sort), [filters, sort, subroute]);
  const visible = filtered.slice(0, showCount);
  const hasMore = showCount < filtered.length;

  // Active filter chips
  const activeChips: { label: string; onRemove: () => void }[] = [];
  if (filters.category) activeChips.push({ label: filters.category, onRemove: () => setFilters((f) => ({ ...f, category: null })) });
  filters.genders.forEach((g) => activeChips.push({ label: g, onRemove: () => setFilters((f) => ({ ...f, genders: f.genders.filter((x) => x !== g) })) }));
  filters.sizes.forEach((s) => activeChips.push({ label: `Size ${s}`, onRemove: () => setFilters((f) => ({ ...f, sizes: f.sizes.filter((x) => x !== s) })) }));
  filters.colors.forEach((c) => activeChips.push({ label: c, onRemove: () => setFilters((f) => ({ ...f, colors: f.colors.filter((x) => x !== c) })) }));
  filters.brands.forEach((b) => activeChips.push({ label: b, onRemove: () => setFilters((f) => ({ ...f, brands: f.brands.filter((x) => x !== b) })) }));
  if (filters.minRating) activeChips.push({ label: `${filters.minRating}★+`, onRemove: () => setFilters((f) => ({ ...f, minRating: null })) });
  if (filters.priceRange[0] > 0 || filters.priceRange[1] < 600) activeChips.push({ label: `GH₵${filters.priceRange[0]}–${filters.priceRange[1]}`, onRemove: () => setFilters((f) => ({ ...f, priceRange: [0, 600] })) });

  const clearAll = () => {
    setFilters({ ...defaultFilters });
  };

  const toggleSection = (name: string) => {
    setOpenSections((prev) => prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]);
  };

  const FilterSidebar = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? "" : "w-[280px] shrink-0 hidden lg:block"}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-bold text-lg">Filters</h3>
        <button onClick={clearAll} className="text-sm text-gold font-body hover:underline">Clear All</button>
      </div>

      {/* Category */}
      <FilterSection title="Category" open={openSections.includes("Category")} toggle={() => toggleSection("Category")}>
        <div className="flex flex-wrap gap-2">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilters((f) => ({ ...f, category: f.category === cat ? null : cat }))}
              className={`relative px-3 py-1.5 rounded-pill text-xs font-body font-medium transition-colors ${
                filters.category === cat ? "bg-gold text-gold-foreground" : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Gender */}
      <FilterSection title="Gender" open={openSections.includes("Gender")} toggle={() => toggleSection("Gender")}>
        {["Men", "Women", "Kids"].map((g) => (
          <label key={g} className="flex items-center gap-3 py-1.5 cursor-pointer">
            <motion.div
              whileTap={{ scale: 0.85 }}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                filters.genders.includes(g) ? "bg-gold border-gold" : "border-border"
              }`}
              onClick={() => setFilters((f) => ({
                ...f,
                genders: f.genders.includes(g) ? f.genders.filter((x) => x !== g) : [...f.genders, g],
              }))}
            >
              {filters.genders.includes(g) && <span className="text-gold-foreground text-xs">✓</span>}
            </motion.div>
            <span className="text-sm font-body">{g}</span>
          </label>
        ))}
      </FilterSection>

      {/* Size */}
      <FilterSection title="Size (UK)" open={openSections.includes("Size (UK)")} toggle={() => toggleSection("Size (UK)")}>
        <div className="grid grid-cols-5 gap-2">
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => setFilters((f) => ({
                ...f,
                sizes: f.sizes.includes(s) ? f.sizes.filter((x) => x !== s) : [...f.sizes, s],
              }))}
              className={`relative py-1.5 rounded-md text-xs font-body font-medium transition-colors ${
                filters.sizes.includes(s) ? "bg-gold text-gold-foreground" : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Color */}
      <FilterSection title="Color" open={openSections.includes("Color")} toggle={() => toggleSection("Color")}>
        <div className="flex flex-wrap gap-3">
          {Object.entries(colorSwatches).map(([name, hex]) => (
            <motion.button
              key={name}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setFilters((f) => ({
                ...f,
                colors: f.colors.includes(name) ? f.colors.filter((x) => x !== name) : [...f.colors, name],
              }))}
              className="relative w-7 h-7 rounded-full border-2 transition-all"
              style={{
                backgroundColor: hex,
                borderColor: filters.colors.includes(name) ? "hsl(var(--gold))" : hex === "#F9F7F4" || hex === "#F5DEB3" ? "#ccc" : "transparent",
                outline: filters.colors.includes(name) ? "2px solid hsl(var(--gold))" : "none",
                outlineOffset: "2px",
              }}
              title={name}
            />
          ))}
        </div>
      </FilterSection>

      {/* Brand */}
      <FilterSection title="Brand" open={openSections.includes("Brand")} toggle={() => toggleSection("Brand")}>
        {brandOptions.map((b) => (
          <label key={b} className="flex items-center gap-3 py-1.5 cursor-pointer">
            <motion.div
              whileTap={{ scale: 0.85 }}
              className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                filters.brands.includes(b) ? "bg-gold border-gold" : "border-border"
              }`}
              onClick={() => setFilters((f) => ({
                ...f,
                brands: f.brands.includes(b) ? f.brands.filter((x) => x !== b) : [...f.brands, b],
              }))}
            >
              {filters.brands.includes(b) && <span className="text-gold-foreground text-xs">✓</span>}
            </motion.div>
            <span className="text-sm font-body">{b}</span>
          </label>
        ))}
      </FilterSection>

      {/* Price Range */}
      <FilterSection title="Price Range" open={openSections.includes("Price Range")} toggle={() => toggleSection("Price Range")}>
        <p className="text-sm font-body text-muted-foreground mb-3">
          GH₵{filters.priceRange[0]} — GH₵{filters.priceRange[1]}
        </p>
        <div className="space-y-2">
          <input
            type="range"
            min={0}
            max={600}
            value={filters.priceRange[0]}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v < filters.priceRange[1]) setFilters((f) => ({ ...f, priceRange: [v, f.priceRange[1]] }));
            }}
            className="w-full accent-gold"
          />
          <input
            type="range"
            min={0}
            max={600}
            value={filters.priceRange[1]}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (v > filters.priceRange[0]) setFilters((f) => ({ ...f, priceRange: [f.priceRange[0], v] }));
            }}
            className="w-full accent-gold"
          />
        </div>
      </FilterSection>

      {/* Rating */}
      <FilterSection title="Rating" open={openSections.includes("Rating")} toggle={() => toggleSection("Rating")}>
        {[4, 3, 2, 1, null].map((r) => (
          <button
            key={r ?? "any"}
            onClick={() => setFilters((f) => ({ ...f, minRating: r }))}
            className={`w-full text-left flex items-center gap-2 py-1.5 px-2 rounded transition-colors text-sm font-body ${
              filters.minRating === r ? "border-l-2 border-gold bg-gold/5" : "hover:bg-muted"
            }`}
          >
            {r ? (
              <>
                <div className="flex">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={12} className={i < r ? "fill-gold text-gold" : "text-border"} />)}</div>
                <span>& up</span>
              </>
            ) : (
              "Any rating"
            )}
          </button>
        ))}
      </FilterSection>
    </div>
  );

  const seoTitle = subroute === "men" ? "Men's Shoes" : subroute === "women" ? "Women's Shoes" : subroute === "kids" ? "Kids' Shoes" : subroute === "sale" ? "Sale" : "Shop All Shoes";
  const seoDesc = subroute === "men" ? "Shop the finest men's footwear from Ghana. Crosscross slides, Ahenema sandals, formal shoes, and more." : subroute === "women" ? "Discover women's shoes crafted in Ghana. Heels, flats, sandals, sneakers, and Ghanaian made styles." : subroute === "kids" ? "Quality kids' footwear made in Ghana. Comfortable, durable shoes for boys, girls, and toddlers." : subroute === "sale" ? "Up to 40% off selected styles. Shop Ghana Made Birkens, Crosscross slides, and more at reduced prices." : "Browse our full collection of men's, women's, and kids' shoes. Crafted in Ghana with premium materials.";

  return (
    <div className="section-padding py-8">
      <SEOHead title={`${seoTitle} | Dwomoh Vogue`} description={seoDesc} url={`/shop${subroute ? `/${subroute}` : ""}`} />
      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 text-sm font-body text-muted-foreground mb-4"
      >
        {preset.breadcrumb.map((crumb, i) => (
          <span key={crumb} className="flex items-center gap-2">
            {i > 0 && <ChevronRight size={12} />}
            {i === 0 ? (
              <Link to="/" className="hover:text-foreground transition-colors">{crumb}</Link>
            ) : i === preset.breadcrumb.length - 1 ? (
              <span className="text-foreground">{crumb}</span>
            ) : (
              <Link to="/shop" className="hover:text-foreground transition-colors">{crumb}</Link>
            )}
          </span>
        ))}
      </motion.nav>

      {/* Heading */}
      <motion.h1
        key={preset.heading}
        initial={{ opacity: 0, filter: "blur(8px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.5 }}
        className="font-heading text-3xl md:text-4xl font-bold mb-2"
      >
        {preset.heading}
      </motion.h1>
      <p className="text-sm text-muted-foreground font-body mb-6">
        Showing {visible.length} of {filtered.length} products
      </p>

      {/* Mobile filter button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-pill bg-muted text-sm font-body font-medium"
        >
          <SlidersHorizontal size={16} /> Filters {activeChips.length > 0 && `(${activeChips.length})`}
        </button>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm"
              onClick={() => setMobileFilterOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 z-[51] w-[85%] max-w-sm bg-card shadow-2xl overflow-y-auto p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-heading font-bold text-lg">Filters</h3>
                <button onClick={() => setMobileFilterOpen(false)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <X size={20} />
                </button>
              </div>
              <FilterSidebar mobile />
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-full shimmer-button py-3 mt-6 text-sm font-bold"
              >
                Show {filtered.length} Products
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex gap-8">
        {/* Desktop sidebar */}
        <FilterSidebar />

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {/* Active chips + sort */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <AnimatePresence>
              <motion.div layout className="flex flex-wrap gap-2">
                {activeChips.map((chip) => (
                  <motion.span
                    key={chip.label}
                    layout
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-pill bg-gold/10 text-gold text-xs font-body font-medium"
                  >
                    {chip.label}
                    <button onClick={chip.onRemove} className="hover:text-foreground"><X size={12} /></button>
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3">
              {/* Sort */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted text-sm font-body"
                >
                  Sort: {sortOptions.find((s) => s.value === sort)?.label}
                  <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {sortOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="absolute right-0 top-full mt-1 bg-card rounded-lg shadow-card-hover border border-border py-1 z-20 min-w-[200px]"
                    >
                      {sortOptions.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => { setSort(opt.value); setSortOpen(false); }}
                          className={`w-full text-left px-4 py-2 text-sm font-body hover:bg-muted transition-colors ${
                            sort === opt.value ? "text-gold font-medium" : ""
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* View toggle */}
              <div className="hidden md:flex items-center bg-muted rounded-md p-0.5">
                {(["grid", "list"] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setViewMode(mode)}
                    className={`relative p-2 rounded-md transition-colors ${viewMode === mode ? "text-gold" : "text-muted-foreground"}`}
                  >
                    {viewMode === mode && (
                      <motion.div layoutId="view-toggle" className="absolute inset-0 bg-card rounded-md shadow-sm" />
                    )}
                    <span className="relative z-10">{mode === "grid" ? <LayoutGrid size={16} /> : <List size={16} />}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Product grid */}
          {loading ? (
            <div className={`grid ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"} gap-4`}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-lg overflow-hidden">
                  <div className="aspect-square bg-muted animate-pulse" />
                  <div className="p-3 space-y-2">
                    <div className="h-4 bg-muted animate-pulse rounded" />
                    <div className="h-3 bg-muted animate-pulse rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, filter: "blur(8px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              className="text-center py-20"
            >
              <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-6xl mb-6">👟</motion.div>
              <h3 className="font-heading text-xl font-bold mb-2">No shoes match your filters.</h3>
              <p className="text-muted-foreground font-body text-sm mb-6">Try adjusting or clearing your filters.</p>
              <button onClick={clearAll} className="shimmer-button px-6 py-2.5 text-sm font-medium">Clear All Filters</button>
            </motion.div>
          ) : (
            <>
              <motion.div
                layout
                className={viewMode === "grid"
                  ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
                  : "space-y-4"
                }
              >
                <AnimatePresence>
                  {visible.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      {viewMode === "list" ? (
                        <Link to={`/product/${product.id}`} className="flex gap-4 bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow p-3">
                          <img src={product.image} alt={product.name} className="w-28 h-28 object-cover rounded-md" />
                          <div className="flex-1">
                            <p className="font-body font-medium">{product.name}</p>
                            <p className="text-sm text-muted-foreground font-body">{product.gender} · {product.category}</p>
                            <p className="font-body font-bold mt-1">
                              {product.originalPrice ? (
                                <>
                                  <span className="text-gold">GH₵{product.price}</span>
                                  <span className="text-muted-foreground line-through text-xs ml-2">GH₵{product.originalPrice}</span>
                                </>
                              ) : `GH₵${product.price}`}
                            </p>
                            <div className="flex items-center gap-1 mt-1">
                              {Array.from({ length: 5 }).map((_, j) => (
                                <Star key={j} size={10} className={j < Math.floor(product.rating) ? "fill-gold text-gold" : "text-border"} />
                              ))}
                              <span className="text-[10px] text-muted-foreground">({product.reviews})</span>
                            </div>
                          </div>
                        </Link>
                      ) : (
                        <ProductCard product={product} />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {hasMore && (
                <div className="text-center mt-10">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowCount((c) => c + 12)}
                    className="shimmer-button px-8 py-3 text-sm font-medium"
                  >
                    Load More
                  </motion.button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const FilterSection = ({
  title,
  open,
  toggle,
  children,
}: {
  title: string;
  open: boolean;
  toggle: () => void;
  children: React.ReactNode;
}) => (
  <div className="border-b border-border py-4">
    <button onClick={toggle} className="w-full flex items-center justify-between text-sm font-body font-medium">
      {title}
      <motion.div animate={{ rotate: open ? 180 : 0 }}>
        <ChevronDown size={14} />
      </motion.div>
    </button>
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <div className="pt-3">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Shop;
