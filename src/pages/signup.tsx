import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

import { Mail, Lock, UserPlus, User, Phone, CreditCard } from "lucide-react";

const Signup = () => {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [aadhar, setAadhar] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("customer");

  const handleSignup = async (e: React.FormEvent) => {

    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name: name,
        phone: phone,
        aadhar: aadhar,
        email: email,
        role: role
      });

      if (role === "station_owner") {
        navigate("/station");
      } else {
        navigate("/customer");
      }

    } catch (error: any) {
      alert(error.message);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-white">

      <div className="bg-green-600 shadow-2xl rounded-xl p-8 w-full max-w-md text-white">

        <div className="flex items-center gap-2 mb-6">
          <UserPlus size={26} />
          <h2 className="text-2xl font-bold">Create Account</h2>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">

          {/* NAME */}
          <div>
            <label className="block text-sm mb-1">Name</label>

            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                className="w-full border p-2 pl-10 rounded text-black bg-white"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          {/* PHONE */}
          <div>
            <label className="block text-sm mb-1">Phone Number</label>

            <div className="relative">
              <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                className="w-full border p-2 pl-10 rounded text-black bg-white"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </div>

          {/* AADHAR */}
          <div>
            <label className="block text-sm mb-1">Aadhar Number</label>

            <div className="relative">
              <CreditCard className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="text"
                className="w-full border p-2 pl-10 rounded text-black bg-white"
                value={aadhar}
                onChange={(e) => setAadhar(e.target.value)}
                required
              />
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="block text-sm mb-1">Email</label>

            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="email"
                className="w-full border p-2 pl-10 rounded text-black bg-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm mb-1">Password</label>

            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input
                type="password"
                className="w-full border p-2 pl-10 rounded text-black bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="block text-sm mb-1">Confirm Password</label>

            <input
              type="password"
              className="w-full border p-2 rounded text-black bg-white"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          {/* ROLE */}
          <div>
            <label className="block text-sm mb-1">Select Role</label>

            <select
              className="w-full border p-2 rounded text-black bg-white"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="customer">Customer</option>
              <option value="station_owner">Station Owner</option>
            </select>
          </div>

          {/* CREATE ACCOUNT */}
          <button
            type="submit"
            className="w-full bg-white text-green-700 font-semibold p-2 rounded hover:bg-gray-100 transition"
          >
            Create Account
          </button>

          {/* BACK TO LOGIN */}
          <button
            type="button"
            className="w-full border border-white p-2 rounded hover:bg-green-700 transition"
            onClick={() => navigate("/login")}
          >
            Back to Login
          </button>

        </form>

      </div>

    </div>

  );

};

export default Signup;