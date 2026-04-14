import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send } from "lucide-react";

const ChatBubble = () => {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[65]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 20 }}
            className="absolute bottom-16 right-0 w-80 bg-card border border-border rounded-xl shadow-card-hover overflow-hidden"
          >
            <div className="bg-primary p-4 flex items-center justify-between">
              <div>
                <h4 className="font-heading font-bold text-primary-foreground text-sm">Dwomoh Vogue</h4>
                <p className="text-primary-foreground/60 text-xs font-body">We typically reply in minutes</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-primary-foreground/60 hover:text-primary-foreground">
                <X size={16} />
              </button>
            </div>
            <div className="p-4 h-48 flex flex-col justify-end">
              <div className="bg-muted rounded-lg rounded-bl-none p-3 max-w-[85%]">
                <p className="text-sm font-body">Hi there! 👋 How can we help you today?</p>
                <span className="text-[10px] text-muted-foreground font-body mt-1 block">Just now</span>
              </div>
            </div>
            <div className="border-t border-border p-3 flex gap-2">
              <input placeholder="Type a message..." className="flex-1 text-sm font-body bg-muted rounded-pill px-4 py-2 outline-none focus:ring-1 focus:ring-gold" />
              <button className="w-9 h-9 rounded-full bg-gold flex items-center justify-center shrink-0">
                <Send size={14} className="text-gold-foreground" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble with dismiss X */}
      <div className="relative">
        {/* Small X to dismiss */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => setDismissed(true)}
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-muted border border-border flex items-center justify-center z-10 hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors"
        >
          <X size={10} />
        </motion.button>

        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-14 h-14 rounded-full bg-gold flex items-center justify-center shadow-lg"
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
                <X size={22} className="text-gold-foreground" />
              </motion.div>
            ) : (
              <motion.div key="chat" initial={{ rotate: 90 }} animate={{ rotate: 0 }} exit={{ rotate: -90 }}>
                <MessageCircle size={22} className="text-gold-foreground" />
              </motion.div>
            )}
          </AnimatePresence>

          {!open && (
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-gold/30"
            />
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default ChatBubble;
