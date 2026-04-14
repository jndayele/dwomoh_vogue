import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const AnnouncementBar = () => {
  const { isLoggedIn, firstName, user } = useAuth();
  const [dismissed, setDismissed] = useState(() => sessionStorage.getItem("bar_dismissed") === "true");
  const [currentMsg, setCurrentMsg] = useState(0);

  const baseMessages = [
    "FREE DELIVERY ON ORDERS OVER GH₵500",
    "Use code WELCOME10 for 10% off your first order",
    "New arrivals just dropped — Shop Ghana Made Birkens",
  ];

  const messages = isLoggedIn
    ? [baseMessages[0], `Welcome back ${firstName}! You have ${user?.points} points to redeem.`, baseMessages[2]]
    : baseMessages;

  useEffect(() => {
    if (dismissed) return;
    const interval = setInterval(() => setCurrentMsg((p) => (p + 1) % messages.length), 4000);
    return () => clearInterval(interval);
  }, [dismissed, messages.length]);

  const handleDismiss = () => {
    sessionStorage.setItem("bar_dismissed", "true");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-primary overflow-hidden"
        >
          <div className="relative flex items-center justify-center py-2 px-10 text-sm">
            <AnimatePresence mode="wait">
              <motion.span
                key={currentMsg}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="gold-gradient-text font-body text-xs md:text-sm tracking-wide"
              >
                {messages[currentMsg]}
              </motion.span>
            </AnimatePresence>
            <button
              onClick={handleDismiss}
              className="absolute right-3 text-accent hover:text-accent/70 transition-colors"
              aria-label="Dismiss"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementBar;
