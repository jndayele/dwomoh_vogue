import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import logo from "@/assets/logo.jpg";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const isActive = focused || email.length > 0;

  return (
    <div className="min-h-screen flex">
      <SEOHead title="Reset Password | Dwomoh Vogue" description="Reset your Dwomoh Vogue account password." url="/forgot-password" noindex />
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0">
          <div className="absolute w-[500px] h-[500px] rounded-full bg-gold/5 blur-[100px] top-1/3 left-1/3" />
        </div>
        <div className="relative z-10 text-center space-y-6 p-12">
          <img src={logo} alt="Dwomoh Vogue" className="h-20 w-auto mx-auto brightness-0 invert" />
          <p className="text-gold text-lg font-heading">Walk Easy, Feel Good</p>
          <p className="text-primary-foreground/50 text-sm font-body max-w-sm mx-auto">
            'Every great journey starts with the right pair of shoes.'
          </p>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <Link to="/login" className="flex items-center gap-2 text-sm text-muted-foreground font-body hover:text-foreground transition-colors">
                  <ArrowLeft size={14} /> Back to Login
                </Link>

                <div>
                  <h1 className="font-heading text-3xl font-bold">
                    {"Reset Password".split(" ").map((word, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        transition={{ delay: i * 0.15, duration: 0.5 }}
                        className="inline-block mr-2"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </h1>
                  <p className="text-muted-foreground text-sm font-body mt-2">
                    Enter your email and we'll send you a reset link.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      className={`w-full px-4 pt-5 pb-2 rounded-lg border-2 bg-transparent text-sm font-body transition-colors outline-none ${focused ? "border-gold" : "border-border"}`}
                    />
                    <label className={`absolute left-4 transition-all pointer-events-none font-body ${isActive ? "top-1.5 text-[10px] text-gold" : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"}`}>
                      Email Address
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || !email}
                    className="shimmer-button w-full py-3 text-sm font-bold disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {loading && <Loader2 size={16} className="animate-spin" />}
                    {loading ? "Sending..." : "Send Reset Link"}
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-8"
              >
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  className="mx-auto"
                >
                  <CheckCircle size={64} className="text-success mx-auto" />
                </motion.div>
                <h2 className="font-heading text-2xl font-bold">Check your inbox!</h2>
                <p className="text-muted-foreground text-sm font-body max-w-sm mx-auto">
                  We've sent a reset link to <strong>{email}</strong>. Check your spam folder too.
                </p>
                <Link
                  to="/login"
                  className="shimmer-button inline-block px-8 py-3 text-sm font-bold"
                >
                  Back to Login
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
