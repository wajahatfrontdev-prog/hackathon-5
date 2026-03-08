"use client";

import { Navbar } from "./navbar";

export function ResponsiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <Navbar />
      <main className="w-full">
        {children}
      </main>
    </div>
  );
}