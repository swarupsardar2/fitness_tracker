import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, ArrowRight } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import logo from "@/assets/logo.png";
import { apiRequest } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signIn } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await apiRequest('/auth/login', 'POST', { email, password });
      
      if (result.user.role !== 'admin') {
        throw new Error("Access denied. You do not have administrator privileges.");
      }

      signIn(result.token, result.user);
      
      toast({
        title: "Access Granted",
        description: "Welcome to the IronForge Admin Panel.",
      });
      navigate("/admin/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary rounded-full blur-[120px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-40 h-40 rounded-2xl mb-4 overflow-hidden">
            <img src={logo} alt="IronForge Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground mb-2 tracking-tight">
            IronForge <span className="text-primary">Admin</span>
          </h1>
          <p className="text-muted-foreground">Authorized Personnel Only</p>
        </div>

        <form onSubmit={handleLogin} className="bg-card border border-border/50 p-8 rounded-2xl shadow-2xl">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@ironforge.com"
                className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all mb-4"
                required
              />
              <label className="block text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wider">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-background border border-border/50 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary/20"
            >
              Access Command Center
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="mt-6 pt-6 border-t border-border/50 text-center">
            <p className="text-xs text-muted-foreground font-medium">
              System Security Level: <span className="text-primary uppercase">High</span>
            </p>
          </div>
        </form>
        
        <button 
          onClick={() => navigate("/")}
          className="mt-8 text-muted-foreground hover:text-foreground text-sm font-medium transition-colors flex items-center justify-center gap-2 w-full"
        >
          Return to Public Site
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;
