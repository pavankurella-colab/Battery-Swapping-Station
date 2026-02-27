import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Zap, Mail, Lock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { toast } from "sonner";

const demoAccounts = [
  { label: "Customer", email: "alex@ev.com", role: "customer" },
  { label: "Station Owner", email: "james@station.com", role: "station_owner" },
  { label: "Admin", email: "admin@bss.com", role: "admin" },
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { toast.error("Please enter an email"); return; }
    const success = login(email, password);
    if (success) {
      const user = demoAccounts.find((d) => d.email === email);
      const route = user?.role === "customer" ? "/customer" : user?.role === "station_owner" ? "/station" : "/admin";
      navigate(route);
      toast.success("Welcome back!");
    } else {
      toast.error("Invalid credentials. Try a demo account below.");
    }
  };

  const quickLogin = (email: string) => {
    const success = login(email, "demo");
    if (success) {
      const user = demoAccounts.find((d) => d.email === email);
      const route = user?.role === "customer" ? "/customer" : user?.role === "station_owner" ? "/station" : "/admin";
      navigate(route);
      toast.success("Welcome back!");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 25% 25%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative z-10 max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center mb-8">
            <Zap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-display font-bold text-primary-foreground mb-4">Smart Battery Swapping System</h1>
          <p className="text-primary-foreground/70 text-lg leading-relaxed">
            Centralized platform for EV battery management, anti-theft protection, and real-time monitoring.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[{ n: "500+", l: "Batteries" }, { n: "50+", l: "Stations" }, { n: "10K+", l: "Swaps" }].map((s) => (
              <div key={s.l} className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <p className="text-2xl font-display font-bold text-primary-foreground">{s.n}</p>
                <p className="text-xs text-primary-foreground/60">{s.l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="font-display font-bold text-xl">BSS</h1>
          </div>

          <div>
            <h2 className="text-2xl font-display font-bold">Welcome back</h2>
            <p className="text-muted-foreground mt-1">Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="email" type="email" placeholder="you@example.com" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="password" type="password" placeholder="••••••••" className="pl-10" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>
            <Button type="submit" className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-opacity">
              Sign In <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </form>

          <div className="space-y-3">
            <p className="text-xs text-muted-foreground text-center uppercase tracking-wider">Quick demo access</p>
            <div className="grid grid-cols-3 gap-2">
              {demoAccounts.map((acc) => (
                <Button key={acc.email} variant="outline" size="sm" className="text-xs" onClick={() => quickLogin(acc.email)}>
                  {acc.label}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
