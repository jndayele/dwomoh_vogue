import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { motion } from "framer-motion";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { Eye, EyeOff, Check } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import logo from "@/assets/logo.jpg";

const getStrength = (pw: string) => {
  if (pw.length < 6) return { level: 0, label: "Too short", color: "bg-destructive" };
  const hasNum = /\d/.test(pw);
  const hasSym = /[^a-zA-Z0-9]/.test(pw);
  if (pw.length >= 8 && hasNum && hasSym) return { level: 4, label: "Strong", color: "bg-success" };
  if (hasNum) return { level: 3, label: "Fair", color: "bg-gold" };
  return { level: 2, label: "Weak", color: "bg-amber-500" };
};

const Signup = () => {
  const { isLoggedIn, login } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState("");
  const [shaking, setShaking] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) return <Navigate to="/" replace />;

  const strength = getStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all fields");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }
    if (!terms) {
      setError("Please agree to the Terms of Service");
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const firstName = name.split(" ")[0];
    login({
      name,
      email,
      points: Math.floor(Math.random() * 100) + 100,
      orders: 0,
      avatar: null,
    });
    toast.success(`Welcome to Dwomoh Vogue, ${firstName}!`);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex">
      <SEOHead title="Create Account | Dwomoh Vogue" description="Join Dwomoh Vogue. Create an account to earn loyalty points, save addresses, and track your orders." url="/signup" noindex />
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
            <span>Secure</span><span>•</span><span>Authentic</span><span>•</span><span>Ghanaian Made</span>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <motion.div
          animate={shaking ? { x: [-8, 8, -8, 8, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md space-y-6"
        >
          <div>
            <h1 className="font-heading text-3xl font-bold">
              {"Create Your Account".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <p className="text-muted-foreground text-sm font-body mt-2">
              Join the Dwomoh Vogue family today
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <FloatingInput label="Full Name" value={name} onChange={setName} />
            <FloatingInput label="Email Address" type="email" value={email} onChange={setEmail} />
            <div className="relative">
              <FloatingInput label="Password" type={showPassword ? "text" : "password"} value={password} onChange={setPassword} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {/* Strength indicator */}
            {password.length > 0 && (
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((seg) => (
                    <motion.div
                      key={seg}
                      className={`h-1 flex-1 rounded-full ${seg <= strength.level ? strength.color : "bg-border"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: seg <= strength.level ? 1 : 0.5 }}
                      style={{ transformOrigin: "left" }}
                    />
                  ))}
                </div>
                <p className="text-xs text-muted-foreground font-body">{strength.label}</p>
              </div>
            )}

            <FloatingInput label="Confirm Password" type="password" value={confirmPassword} onChange={setConfirmPassword} />

            <label className="flex items-start gap-2 cursor-pointer">
              <div
                onClick={() => setTerms(!terms)}
                className={`w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${terms ? "bg-gold border-gold" : "border-border"}`}
              >
                {terms && <Check size={10} className="text-gold-foreground" />}
              </div>
              <span className="text-xs text-muted-foreground font-body">
                I agree to the{" "}
                <a href="#" className="text-gold hover:underline">Terms of Service</a> and{" "}
                <a href="#" className="text-gold hover:underline">Privacy Policy</a>
              </span>
            </label>

            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-destructive text-sm font-body">
                {error}
              </motion.p>
            )}

            <button type="submit" disabled={loading} className="shimmer-button w-full py-3 text-sm font-bold disabled:opacity-60">
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground font-body">
            Already have an account?{" "}
            <Link to="/login" className="text-gold font-medium hover:underline">Login</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

const FloatingInput = ({ label, type = "text", value, onChange }: { label: string; type?: string; value: string; onChange: (v: string) => void }) => {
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
        className={`w-full px-4 pt-5 pb-2 rounded-lg border-2 bg-transparent text-sm font-body transition-colors outline-none ${focused ? "border-gold" : "border-border"}`}
      />
      <label className={`absolute left-4 transition-all pointer-events-none font-body ${isActive ? "top-1.5 text-[10px] text-gold" : "top-1/2 -translate-y-1/2 text-sm text-muted-foreground"}`}>
        {label}
      </label>
    </div>
  );
};

export default Signup;
