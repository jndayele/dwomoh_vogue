import { useState, useMemo } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { blogPosts, blogTags } from "@/data/blogPosts";

const Blog = () => {
  const [activeTag, setActiveTag] = useState("All");

  const filtered = useMemo(() => {
    if (activeTag === "All") return blogPosts;
    return blogPosts.filter((p) => p.tag === activeTag);
  }, [activeTag]);

  const featured = filtered[0];
  const grid = filtered.slice(1);

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <SEOHead title="Stories & Style — Blog | Dwomoh Vogue" description="Explore Ghanaian footwear culture, styling tips, care guides, and the latest drops from Dwomoh Vogue." url="/blog" />
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-2"
        >
          Stories & Style
        </motion.h1>
        <p className="text-center text-muted-foreground font-body mb-10">
          Culture, craft, and footwear from the heart of Ghana.
        </p>

        {/* Featured post */}
        {featured && (
          <Link to={`/blog/${featured.slug}`} className="block mb-10">
            <motion.div
              whileInView={{ scale: [0.97, 1] }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[21/9] bg-muted overflow-hidden">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.4 }}
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 md:p-10">
                <span className="inline-block px-3 py-1 rounded-full bg-gold text-gold-foreground text-xs font-bold mb-3">{featured.tag}</span>
                <span className="text-primary-foreground/60 text-xs ml-3">{featured.date}</span>
                <h2 className="font-heading text-xl md:text-3xl font-bold text-primary-foreground mb-2">{featured.title}</h2>
                <p className="text-primary-foreground/70 text-sm font-body max-w-lg">{featured.excerpt}</p>
              </div>
            </motion.div>
          </Link>
        )}

        {/* Tag chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {blogTags.map((tag) => (
            <motion.button
              key={tag}
              layout
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium font-body transition-colors ${
                activeTag === tag
                  ? "bg-gold text-gold-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <AnimatePresence mode="popLayout">
            {(grid.length > 0 ? grid : filtered).map((post) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0, transition: { duration: 0.15 } }}
                className="group"
              >
                <Link to={`/blog/${post.slug}`} className="block">
                  <div className="rounded-xl overflow-hidden border border-border bg-card hover:shadow-md transition-shadow">
                    <div className="aspect-video overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-bold text-gold">{post.tag}</span>
                        <span className="text-xs text-muted-foreground">{post.date}</span>
                      </div>
                      <h3 className="font-heading font-bold text-base mb-2 line-clamp-2 group-hover:text-gold transition-colors">{post.title}</h3>
                      <p className="text-sm text-muted-foreground font-body line-clamp-2 mb-3">{post.excerpt}</p>
                      <motion.span whileHover={{ x: 4 }} className="text-sm text-gold font-medium inline-flex items-center gap-1">
                        Read More <ArrowRight size={14} />
                      </motion.span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Newsletter strip */}
        <div className="rounded-2xl bg-primary p-8 md:p-12 text-center">
          <h3 className="font-heading text-xl md:text-2xl font-bold text-primary-foreground mb-4">Get style tips delivered to your inbox</h3>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded-pill bg-primary-foreground/10 border border-primary-foreground/20 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-1 focus:ring-gold font-body"
            />
            <button className="shimmer-button px-6 py-3 text-sm font-bold rounded-pill">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
