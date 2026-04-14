import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { Link, useNavigate, Navigate, useLocation } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { VALID_CREDENTIALS, dummyUser } from "@/data/products";
import { toast } from "sonner";
import logo from "@/assets/logo.jpg";

const Login = () => {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) return <Navigate to="/" replace />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }

    if (email !== VALID_CREDENTIALS.email || password !== VALID_CREDENTIALS.password) {
      setError("Invalid email or password");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    login(dummyUser);
    toast.success("Welcome back, Kofi!");
    navigate(from);
  };

  return (
    <div className="min-h-screen flex">
      <SEOHead title="Log In | Dwomoh Vogue" description="Log in to your Dwomoh Vogue account to track orders and manage your profile." url="/login" noindex />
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
          <div className="flex justify-center gap-4 text-primary-foreground/40 text-xs font-body">
            <span>Secure</span>
            <span>•</span>
            <span>Authentic</span>
            <span>•</span>
            <span>Ghanaian Made</span>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          animate={shaking ? { x: [-8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md space-y-8"
        >
          <div>
            <h1 className="font-heading text-3xl font-bold">
              {"Welcome Back".split(" ").map((word, i) => (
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
              Sign in to your Dwomoh Vogue account
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <FloatingInput
              label="Email Address"
              type="email"
              value={email}
              onChange={setEmail}
            />
            <div className="relative">
              <FloatingInput
                label="Password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={setPassword}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-destructive text-sm font-body"
              >
                {error}
              </motion.p>
            )}

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-gold font-body hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="shimmer-button w-full py-3 text-sm font-bold disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground font-body">
            Don't have an account?{" "}
            <Link to="/signup" className="text-gold font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Floating label input
const FloatingInput = ({
  label,
  type = "text",
  value,
  onChange,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
}) => {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full px-4 pt-5 pb-2 rounded-lg border-2 bg-transparent text-sm font-body transition-colors outline-none ${
          focused ? "border-gold" : "border-border"
        }`}
      />
      <label
        className={`absolute left-4 transition-all pointer-events-none font-body ${
          isActive
            ? "top-1.5 text-[10px] text-gold"
            : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"
        }`}
      >
        {label}
      </label>
    </div>
  );
};

export default Login;
