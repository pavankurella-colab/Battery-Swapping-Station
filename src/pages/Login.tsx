import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase";

import { Zap, Mail, Lock, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { motion } from "framer-motion";
import { toast } from "sonner";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {

    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter an email");
      return;
    }

    if (!password.trim()) {
      toast.error("Please enter a password");
      return;
    }

    try {

      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      const user = userCredential.user;

      toast.success("Login successful!");

      // Get role from Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {

        const role = docSnap.data().role;

        if (role === "station_owner") {
          navigate("/station");
        } else {
          navigate("/customer");
        }

      } else {

        toast.error("User role not found");

      }

    } catch (error: any) {

      toast.error(error.message);

    }

  };

  return (

    <div className="min-h-screen flex">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero items-center justify-center p-12">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md"
        >

          <div className="w-16 h-16 rounded-2xl bg-primary-foreground/20 flex items-center justify-center mb-8">
            <Zap className="w-8 h-8 text-primary-foreground" />
          </div>

          <h1 className="text-4xl font-bold text-primary-foreground mb-4">
            Smart Battery Swapping System
          </h1>

          <p className="text-primary-foreground/70 text-lg">
            Centralized platform for EV battery management and monitoring.
          </p>

        </motion.div>

      </div>

      {/* RIGHT PANEL */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-6"
        >

          <div>
            <h2 className="text-2xl font-bold">Welcome</h2>
            <p className="text-muted-foreground mt-1">
              Login to your account
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* EMAIL */}
            <div className="space-y-2">

              <Label>Email</Label>

              <div className="relative">

                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div className="space-y-2">

              <Label>Password</Label>

              <div className="relative">

                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

                <Input
                  type="password"
                  placeholder="••••••••"
                  className="pl-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

              </div>

            </div>

            {/* LOGIN BUTTON */}
            <Button
              type="submit"
              className="w-full gradient-primary text-primary-foreground"
            >
              Sign In <ChevronRight className="ml-1 h-4 w-4" />
            </Button>

            {/* CREATE ACCOUNT */}
            <Button
              type="button"
              variant="outline"
              className="w-full"
              onClick={() => navigate("/signup")}
            >
              Create Account
            </Button>

          </form>

        </motion.div>

      </div>

    </div>

  );

};

export default Login;