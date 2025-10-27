// src/app/(dashboard)/layout.tsx
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar"; // We'll create this next

// This component wraps all pages inside the (dashboard) group
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If loading is finished and there's no user, redirect to login
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  // While loading, show a simple loader
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  // If user is logged in, show the dashboard
  if (user) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* We can add a shared navbar here */}
        <Navbar userEmail={user.email} onLogout={logout} />
        <main>{children}</main>
      </div>
    );
  }

  // This is a fallback, but useEffect should have redirected
  return null;
}