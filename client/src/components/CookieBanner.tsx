import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

const CookieBanner = () => {
  const [visible, setVisible] = useState(
    () => !localStorage.getItem("cookie_accepted")
  );

  const accept = () => {
    localStorage.setItem("cookie_accepted", "true");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className="fixed bottom-0 left-0 right-0 z-[70] p-4 md:p-6"
        >
          <div className="max-w-4xl mx-auto bg-card border border-border rounded-xl shadow-card-hover p-5 flex flex-col md:flex-row items-start md:items-center gap-4">
            <Cookie size={24} className="text-gold shrink-0 mt-1 md:mt-0" />
            <div className="flex-1">
              <p className="text-sm font-body text-foreground">
                We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
              </p>
              <p className="text-xs font-body text-muted-foreground mt-1">
                Read our <a href="#" className="text-gold hover:underline">Cookie Policy</a> for more information.
              </p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                onClick={accept}
                className="shimmer-button px-5 py-2 text-sm font-medium"
              >
                Accept All
              </button>
              <button
                onClick={accept}
                className="px-4 py-2 text-sm font-body text-muted-foreground hover:text-foreground border border-border rounded-pill transition-colors"
              >
                Reject
              </button>
            </div>
            <button
              onClick={accept}
              className="absolute top-3 right-3 md:hidden text-muted-foreground"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
