import React, { Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import Layout from "@/components/layout/Layout";
import ErrorBoundary from "@/components/ErrorBoundary";
import PageLoadingSpinner from "@/components/PageLoadingSpinner";
import ScrollToTop from "@/components/ScrollToTop";

// Lazy-loaded pages
const Index = React.lazy(() => import("./pages/Index"));
const Shop = React.lazy(() => import("./pages/Shop"));
const ProductDetail = React.lazy(() => import("./pages/ProductDetail"));
const Login = React.lazy(() => import("./pages/Login"));
const Signup = React.lazy(() => import("./pages/Signup"));
const ForgotPassword = React.lazy(() => import("./pages/ForgotPassword"));
const NotFound = React.lazy(() => import("./pages/NotFound"));
const Cart = React.lazy(() => import("./pages/Cart"));
const Checkout = React.lazy(() => import("./pages/Checkout"));
const Account = React.lazy(() => import("./pages/Account"));
const TrackOrder = React.lazy(() => import("./pages/TrackOrder"));
const Faq = React.lazy(() => import("./pages/Faq"));
const Contact = React.lazy(() => import("./pages/Contact"));
const Returns = React.lazy(() => import("./pages/Returns"));
const Shipping = React.lazy(() => import("./pages/Shipping"));
const Blog = React.lazy(() => import("./pages/Blog"));
const BlogPost = React.lazy(() => import("./pages/BlogPost"));
const About = React.lazy(() => import("./pages/About"));
const PrivacyPolicy = React.lazy(() => import("./pages/LegalPages").then(m => ({ default: m.PrivacyPolicy })));
const TermsOfService = React.lazy(() => import("./pages/LegalPages").then(m => ({ default: m.TermsOfService })));
const CookiePolicy = React.lazy(() => import("./pages/LegalPages").then(m => ({ default: m.CookiePolicy })));

const queryClient = new QueryClient();

const LazyPage = ({ children }: { children: React.ReactNode }) => (
  <ErrorBoundary>
    <Suspense fallback={<PageLoadingSpinner />}>{children}</Suspense>
  </ErrorBoundary>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ErrorBoundary>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Layout><LazyPage><Index /></LazyPage></Layout>} />
              <Route path="/shop" element={<Layout><LazyPage><Shop /></LazyPage></Layout>} />
              <Route path="/shop/:subroute" element={<Layout><LazyPage><Shop /></LazyPage></Layout>} />
              <Route path="/shop/:gender/:category" element={<Layout><LazyPage><Shop /></LazyPage></Layout>} />
              <Route path="/product/:id" element={<Layout><LazyPage><ProductDetail /></LazyPage></Layout>} />
              <Route path="/cart" element={<Layout><LazyPage><Cart /></LazyPage></Layout>} />
              <Route path="/checkout" element={<LazyPage><Checkout /></LazyPage>} />
              <Route path="/account" element={<Layout><LazyPage><Account /></LazyPage></Layout>} />
              <Route path="/track-order" element={<Layout><LazyPage><TrackOrder /></LazyPage></Layout>} />
              <Route path="/faq" element={<Layout><LazyPage><Faq /></LazyPage></Layout>} />
              <Route path="/contact" element={<Layout><LazyPage><Contact /></LazyPage></Layout>} />
              <Route path="/returns" element={<Layout><LazyPage><Returns /></LazyPage></Layout>} />
              <Route path="/shipping" element={<Layout><LazyPage><Shipping /></LazyPage></Layout>} />
              <Route path="/blog" element={<Layout><LazyPage><Blog /></LazyPage></Layout>} />
              <Route path="/blog/:slug" element={<Layout><LazyPage><BlogPost /></LazyPage></Layout>} />
              <Route path="/about" element={<Layout><LazyPage><About /></LazyPage></Layout>} />
              <Route path="/privacy-policy" element={<Layout><LazyPage><PrivacyPolicy /></LazyPage></Layout>} />
              <Route path="/terms-of-service" element={<Layout><LazyPage><TermsOfService /></LazyPage></Layout>} />
              <Route path="/cookie-policy" element={<Layout><LazyPage><CookiePolicy /></LazyPage></Layout>} />
              <Route path="/login" element={<LazyPage><Login /></LazyPage>} />
              <Route path="/signup" element={<LazyPage><Signup /></LazyPage>} />
              <Route path="/forgot-password" element={<LazyPage><ForgotPassword /></LazyPage>} />
              <Route path="*" element={<Layout><LazyPage><NotFound /></LazyPage></Layout>} />
            </Routes>
          </ErrorBoundary>
        </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);


export default App;
