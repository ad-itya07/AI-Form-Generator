// src/components/Navbar.tsx
"use client";

import Link from "next/link";

interface NavbarProps {
  userEmail: string;
  onLogout: () => void;
}

export default function Navbar({ userEmail, onLogout }: NavbarProps) {
  return (
    <nav className="flex items-center justify-between bg-white p-4 shadow-md">
      <Link href="/dashboard" className="text-xl font-bold text-blue-600">
        AI Forms
      </Link>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-gray-700">{userEmail}</span>
        <button
          onClick={onLogout}
          className="rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}