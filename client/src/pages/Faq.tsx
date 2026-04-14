import { useState, useMemo } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { faqCategories } from "@/data/faqData";

const Faq = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [openCategory, setOpenCategory] = useState<number>(0);
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return faqCategories;
    const q = searchQuery.toLowerCase();
    return faqCategories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) => item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  const highlight = (text: string) => {
    if (!searchQuery.trim()) return text;
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? <span key={i} className="text-gold font-semibold">{part}</span> : part
    );
  };

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <SEOHead title="FAQ — Help Center | Dwomoh Vogue" description="Find answers to common questions about orders, shipping, returns, sizing, and payments at Dwomoh Vogue." url="/faq" />
      <div className="max-w-3xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-2"
        >
          Help Center
        </motion.h1>
        <p className="text-center text-muted-foreground font-body mb-8">
          Find answers to the most common questions.
        </p>

        {/* Search */}
        <motion.div layout className="relative mb-10">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help..."
            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border bg-card text-sm font-body focus:outline-none focus:ring-2 focus:ring-gold transition-all"
          />
        </motion.div>

        {/* Categories */}
        <AnimatePresence mode="sync">
          {filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
              <HelpCircle size={48} className="mx-auto text-muted-foreground/40 mb-4" />
              <p className="text-muted-foreground font-body">No results found for "{searchQuery}"</p>
              <p className="text-sm text-muted-foreground/60 mt-1">Try a different search term.</p>
            </motion.div>
          ) : (
            filtered.map((cat, catIdx) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: catIdx * 0.07 }}
                className="mb-4"
              >
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={() => setOpenCategory(openCategory === catIdx ? -1 : catIdx)}
                  className="w-full flex items-center justify-between p-4 rounded-xl bg-card border border-border hover:border-gold/40 transition-all"
                >
                  <span className="font-heading font-bold text-base">{cat.name}</span>
                  <motion.div animate={{ rotate: openCategory === catIdx ? 180 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
                    <ChevronDown size={18} className="text-muted-foreground" />
                  </motion.div>
                </motion.button>

                <AnimatePresence>
                  {openCategory === catIdx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 200, damping: 25 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 space-y-2 pl-2">
                        {cat.items.map((item, qIdx) => {
                          const qKey = `${cat.name}-${qIdx}`;
                          const isOpen = openQuestion === qKey;
                          return (
                            <motion.div
                              key={qKey}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: qIdx * 0.05 }}
                            >
                              <button
                                onClick={() => setOpenQuestion(isOpen ? null : qKey)}
                                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-left"
                              >
                                <span className="text-sm font-medium font-body pr-4">{highlight(item.question)}</span>
                                <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ type: "spring", stiffness: 300 }}>
                                  <ChevronUp size={14} className="text-muted-foreground shrink-0" />
                                </motion.div>
                              </button>
                              <AnimatePresence>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <p className="text-sm text-muted-foreground font-body px-3 pb-3 leading-relaxed">
                                      {highlight(item.answer)}
                                    </p>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))
          )}
        </AnimatePresence>

        {/* CTA */}
        <motion.div whileHover={{ x: 4 }} className="mt-10 text-center">
          <p className="text-muted-foreground font-body text-sm mb-2">Can't find what you're looking for?</p>
          <Link to="/contact" className="text-gold font-medium text-sm hover:underline">Contact Us →</Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Faq;
