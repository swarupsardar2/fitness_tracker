import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Dumbbell, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import logo from "@/assets/logo.png";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signIn } = useAuth();

  // Mock users for demo
  const mockUsers = [
    { email: "demo@example.com", password: "demo123", fullName: "Demo User" },
    { email: "test@fitai.com", password: "test123", fullName: "Test Athlete" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const result = await apiRequest('/auth/login', 'POST', { email, password });
        
        signIn(result.token, result.user);
        
        toast({
          title: "Success!",
          description: `Welcome back, ${result.user.fullName}!`,
        });
        
        navigate("/dashboard");
      } else {
        if (!fullName.trim()) {
          throw new Error("Full name is required");
        }
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters");
        }
        
        const result = await apiRequest('/auth/signup', 'POST', { fullName, email, password });
        
        signIn(result.token, result.user);
        
        toast({
          title: "Account created!",
          description: `Welcome, ${result.user.fullName}! Let's explore nearby gyms.`,
        });
        
        navigate("/dashboard");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "var(--gradient-hero)" }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center gap-2 mb-4">
            <img src={logo} alt="IronForge Logo" className="h-28 w-auto" />
            <span className="font-display text-3xl font-bold tracking-wider text-primary">
              IRON<span className="text-foreground">FORGE</span>
            </span>
          </a>
          <h1 className="font-display text-2xl font-bold mt-2">
            {isLogin ? "WELCOME BACK" : "JOIN THE FORGE"}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {isLogin ? "Log in to track your fitness journey" : "Create your account to get started"}
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <Button type="submit" className="w-full font-display uppercase tracking-wider" disabled={loading}>
                  {loading ? "Please wait..." : isLogin ? "Log In" : "Create Account"}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {isLogin ? "Don't have an account? Sign up" : "Already have an account? Log in"}
                </button>
              </div>

              {/* Demo Credentials */}
              {isLogin && (
                <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-xs font-semibold text-primary mb-3">DEMO CREDENTIALS</p>
                  <div className="space-y-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Email:</p>
                      <p className="text-foreground font-mono">demo@example.com</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Password:</p>
                      <p className="text-foreground font-mono">demo123</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEmail("demo@example.com");
                        setPassword("demo123");
                      }}
                      className="mt-2 w-full bg-primary/20 text-primary px-3 py-2 rounded hover:bg-primary/30 transition-all text-xs font-semibold"
                    >
                      Auto-fill Demo Credentials
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      );
    };

    export default Auth;
