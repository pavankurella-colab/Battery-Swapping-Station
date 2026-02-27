import React from "react";
import { Link } from "react-router-dom";
import { Zap, Battery, Shield, BarChart3, ArrowRight, MapPin, Users, ArrowLeftRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const features = [
  { icon: Battery, title: "Smart Battery Tracking", desc: "Real-time monitoring of battery health, charge levels, and lifecycle across your entire network." },
  { icon: Shield, title: "Anti-Theft Protection", desc: "Suspicious activity detection, audit logs, and battery locking to prevent unauthorized usage." },
  { icon: ArrowLeftRight, title: "Seamless Swapping", desc: "Request, approve, and complete battery swaps in seconds with full validation and billing." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Revenue trends, swap volumes, battery health distribution, and station performance at a glance." },
  { icon: MapPin, title: "Station Network", desc: "Find nearby stations, check availability, and manage multi-location battery inventories." },
  { icon: Users, title: "Role-Based Access", desc: "Dedicated dashboards for customers, station owners, and administrators with secure access control." },
];

const stats = [
  { value: "500+", label: "Batteries Managed" },
  { value: "50+", label: "Swap Stations" },
  { value: "10K+", label: "Successful Swaps" },
  { value: "99.9%", label: "Uptime" },
];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="sticky top-0 z-50 glass border-b">
        <div className="container mx-auto flex items-center justify-between h-16 px-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg">BSS</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/login">
              <Button size="sm" className="gradient-primary text-primary-foreground hover:opacity-90">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="container mx-auto px-4 py-24 lg:py-36 relative">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" /> Smart Battery Management Platform
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight mb-6">
              Intelligent Battery Swapping & <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Anti-Theft System</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              A centralized platform for EV battery lifecycle management. Track ownership, prevent theft, 
              monitor health, handle billing, and manage station inventory — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/login">
                <Button size="lg" className="gradient-primary text-primary-foreground hover:opacity-90 px-8 h-12 text-base">
                  Launch Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline" className="px-8 h-12 text-base">
                  View Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <motion.div key={stat.label} {...fadeUp} className="text-center">
                <p className="text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Everything You Need</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Complete battery swapping ecosystem with real-time monitoring, anti-theft protection, and comprehensive analytics.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-xl border bg-card shadow-card hover:shadow-elevated transition-all"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div {...fadeUp} className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Three Powerful Dashboards</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Purpose-built interfaces for every stakeholder in the battery swapping ecosystem.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { role: "Customer", desc: "Monitor your battery in real-time, request swaps, view billing history, and get low-charge alerts.", color: "from-primary to-secondary" },
              { role: "Station Owner", desc: "Manage battery inventory, approve swap requests, track revenue, and monitor customer activity.", color: "from-secondary to-accent" },
              { role: "Super Admin", desc: "Global analytics, station oversight, battery lifecycle tracking, and anti-theft monitoring.", color: "from-accent to-primary" },
            ].map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative overflow-hidden rounded-xl border bg-card p-6"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />
                <h3 className="font-display font-bold text-xl mt-2 mb-3">{item.role}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                <Link to="/login" className="inline-flex items-center text-sm text-primary font-medium mt-4 hover:underline">
                  Try Demo <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="gradient-hero rounded-2xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, white 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">Ready to Get Started?</h2>
              <p className="text-primary-foreground/70 max-w-md mx-auto mb-8">Join the smart battery swapping revolution. Launch your dashboard now.</p>
              <Link to="/login">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 h-12 text-base font-semibold">
                  Launch Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md gradient-primary flex items-center justify-center">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-sm">BSS Platform</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 Smart Battery Swapping System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
