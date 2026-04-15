import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import bannerImg from "@/assets/collection-banner.jpg";

const CollectionBanner = () => {
  return (
    <section className="py-4 md:py-8">
      <div className="section-padding">
        <Link to="/shop">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl group cursor-pointer"
          >
            <img
              src={bannerImg}
              alt="Dwomoh Vogue shoe and slide collection"
              className="w-full h-[280px] md:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/40 to-transparent flex items-center">
              <div className="p-8 md:p-14 max-w-lg">
                <h3 className="font-heading text-2xl md:text-4xl font-bold text-primary-foreground mb-3">
                  The Full Collection
                </h3>
                <p className="text-primary-foreground/70 font-body text-sm md:text-base mb-5">
                  From slides to sandals, heels to ahenema — discover footwear crafted for every occasion.
                </p>
                <span className="shimmer-button px-6 py-2.5 text-sm font-bold inline-block">
                  Explore Now
                </span>
              </div>
            </div>
          </motion.div>
        </Link>
      </div>
    </section>
  );
};

export default CollectionBanner;
