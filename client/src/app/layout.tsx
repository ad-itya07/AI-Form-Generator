// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
// --- REMOVE THIS ---
// import { Toaster } from "react-hot-toast";
// --- ADD THIS ---
import { Toaster } from "@/components/ui/sonner"; // shadcn's toaster

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Form Generator",
  description: "Generate forms with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
          {/* Add shadcn's Toaster */}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}