import { AnimatePresence } from "framer-motion";
import { m, LazyMotion, domAnimation } from "framer-motion";
import { useLocation } from "react-router-dom";
import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import Footer from "./Footer";
import CookieBanner from "@/components/CookieBanner";
import ChatBubble from "@/components/ChatBubble";
import SkipToContent from "@/components/SkipToContent";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen flex flex-col">
        <SkipToContent />
        <AnnouncementBar />
        <Header />
        <AnimatePresence mode="wait">
          <m.main
            id="main-content"
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex-1"
          >
            {children}
          </m.main>
        </AnimatePresence>
        <Footer />
        <CookieBanner />
        <ChatBubble />
      </div>
    </LazyMotion>
  );
};

export default Layout;
