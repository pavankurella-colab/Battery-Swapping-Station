import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

type UserRole = "customer" | "station_owner" | null;

interface AuthContextType {
  user: User | null;
  role: UserRole;
  loading: boolean;
  isAuthenticated: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {

      setLoading(true);

      if (firebaseUser) {

        setUser(firebaseUser);

        try {
          const docRef = doc(db, "users", firebaseUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {

            const userData = docSnap.data();
            setRole(userData.role || "customer");

          } else {
            // ✅ FIRST TIME USER → CREATE DOCUMENT
            await setDoc(docRef, {
              role: "customer",
              createdAt: new Date()
            });

            setRole("customer");
          }

        } catch (error) {

          console.error("Error fetching role:", error);

          // ✅ FALLBACK (prevents crash)
          setRole("customer");

        }

      } else {

        setUser(null);
        setRole(null);

      }

      setLoading(false);

    });

    return () => unsubscribe();

  }, []);

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        loading,
        isAuthenticated: !!user,
        logout
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );

};