import { useParams, Link } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag, Share2 } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { products } from "@/data/products";
import { useCartContext } from "@/contexts/CartContext";
import { toast } from "sonner";

const BlogPost = () => {
  const { slug } = useParams();
  const { addToCart } = useCartContext();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="section-padding py-16 text-center min-h-[50vh] flex flex-col items-center justify-center">
        <h1 className="font-heading text-2xl font-bold mb-4">Post not found</h1>
        <Link to="/blog" className="text-gold font-medium hover:underline">← Back to Blog</Link>
      </div>
    );
  }

  const readTime = Math.ceil(post.body.join(" ").split(" ").length / 200);
  const shopProducts = post.shopProducts.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const handleAddToCart = (product: any) => {
    addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, size: 9, color: "Black", width: null, quantity: 1 });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="section-padding py-16 min-h-[70vh]">
      <SEOHead title={`${post.title} | Dwomoh Vogue Blog`} description={post.excerpt} url={`/blog/${post.slug}`} image={post.image} />
      {/* Hero */}
      <motion.div
        whileInView={{ scale: [0.97, 1] }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto rounded-2xl overflow-hidden mb-8"
      >
        <img src={post.image} alt={post.title} className="w-full aspect-[2/1] object-cover" />
      </motion.div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 items-start">
        {/* Article */}
        <article className="max-w-[720px]">
          <div className="flex items-center gap-3 text-sm text-muted-foreground font-body mb-3">
            <span className="px-2 py-0.5 rounded-full bg-gold/10 text-gold font-bold text-xs">{post.tag}</span>
            <span>{post.date}</span>
          </div>
          <motion.h1
            initial={{ opacity: 0, filter: "blur(10px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6 }}
            className="font-heading text-2xl md:text-4xl font-bold mb-3"
          >
            {post.title}
          </motion.h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground font-body mb-8">
            <span>By Dwomoh Vogue Team</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {readTime} min read</span>
          </div>

          <div className="article-body space-y-5">
            {post.body.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="article-paragraph text-muted-foreground font-body leading-relaxed"
              >
                {para}
              </motion.p>
            ))}

            {post.pullQuote && (
              <motion.blockquote
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="border-l-4 border-gold pl-6 py-2 my-8 italic font-heading text-lg text-foreground/80"
              >
                "{post.pullQuote}"
              </motion.blockquote>
            )}
          </div>

          {/* Tags & Share */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-10 pt-6 border-t border-border">
            <div className="flex items-center gap-2 text-sm font-body">
              <Tag size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">Tagged:</span>
              <span className="font-medium">{post.tag}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground font-body">
              <Share2 size={14} />
              <span>Share:</span>
              {["Instagram", "Twitter", "WhatsApp"].map((s) => (
                <a key={s} href="#" className="text-gold hover:underline">{s}</a>
              ))}
            </div>
          </div>

          {/* Related */}
          <div className="mt-12">
            <h3 className="font-heading font-bold text-lg mb-4">More Stories</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedPosts.map((rp) => (
                <Link key={rp.slug} to={`/blog/${rp.slug}`} className="p-4 rounded-xl border border-border bg-card hover:border-gold/40 transition-colors">
                  <h4 className="font-heading font-bold text-sm mb-1">{rp.title}</h4>
                  <p className="text-xs text-muted-foreground font-body line-clamp-2">{rp.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <Link to="/blog" className="text-sm text-gold font-medium hover:underline inline-flex items-center gap-1">
              <ArrowLeft size={14} /> Back to Blog
            </Link>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="hidden lg:block sticky top-28 space-y-4" style={{ maxHeight: "calc(100vh - 120px)", overflowY: "auto" }}>
          <h3 className="font-heading font-bold text-sm">Shop This Look</h3>
          {shopProducts.map((product: any) => (
            <div key={product.id} className="p-3 rounded-xl border border-border bg-card hover:shadow-md transition-shadow">
              <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-2">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm font-medium font-body">{product.name}</p>
              <p className="text-sm text-gold font-bold">GH₵{product.price}</p>
              <button onClick={() => handleAddToCart(product)} className="mt-2 w-full py-2 text-xs font-medium rounded-pill border border-gold text-gold hover:bg-gold hover:text-gold-foreground transition-colors">
                Add to Cart
              </button>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
};

export default BlogPost;
