// src/context/AuthContext.tsx
"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import { toast } from "sonner";

// Define the shape of the user object
interface IUser {
  _id: string;
  email: string;
}

// Define the shape of the context
interface IAuthContext {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
}

// Create the context
const AuthContext = createContext<IAuthContext | null>(null);

// Create the provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true); // Start as true
  const router = useRouter();

  // Check for existing token on initial load
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse auth from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // --- Auth Functions ---

  const login = async (data: any) => {
    try {
      const res = await api.post("/auth/login", data);
      const { token, ...userData } = res.data;

      setToken(token);
      setUser(userData);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      toast("Success", {description: "Login successful!" });
      router.push("/dashboard");
    } catch (error: any) {
      toast("Error", {description: error.response?.data?.message || "Login failed"});
    }
  };

  const register = async (data: any) => {
    try {
      const res = await api.post("/auth/register", data);
      const { token, ...userData } = res.data;

      setToken(token);
      setUser(userData);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(userData));

      toast("Success", {description: "Registration successful!" });
      router.push("/dashboard");
    } catch (error: any) {
      toast("Error", {description: error.response?.data?.message || "Registration failed"});
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast("Success", {description: "Logged out successfully!" });
    router.push("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Create a custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
