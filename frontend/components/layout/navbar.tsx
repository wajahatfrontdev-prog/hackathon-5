"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MessageSquare,
  Settings,
  BarChart3,
  Zap,
  Activity,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const navigation = [
  { name: "Channels", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Activity", href: "/activity", icon: Activity },
  { name: "Conversations", href: "/conversations", icon: MessageSquare },
  { name: "Support", href: "/support", icon: MessageSquare },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-black via-gray-900 to-black border-b border-gray-800 sticky top-0 z-50 backdrop-blur-sm shadow-lg">
      <div className="max-w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-br from-[#FF3B3B] to-[#FF5A5A] rounded-lg flex items-center justify-center shadow-lg shadow-[#FF3B3B]/30">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-bold text-[#FFFFFF]">Apex Support</h1>
              <p className="text-xs text-[#FF5A5A]">Customer Success</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium",
                    isActive
                      ? "bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] text-white shadow-lg shadow-[#FF3B3B]/30"
                      : "text-[#F5F5F5] hover:bg-gray-800 hover:text-[#FF5A5A]"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Status Indicator */}
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg border border-[#FF3B3B]/30">
            <div className="w-2 h-2 bg-[#FF5A5A] rounded-full animate-pulse shadow-lg shadow-[#FF5A5A]/50"></div>
            <span className="text-xs text-[#F5F5F5]">AI Online</span>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-[#F5F5F5]" />
            ) : (
              <Menu className="w-6 h-6 text-[#F5F5F5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-800 bg-black/95 backdrop-blur-sm">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] text-white shadow-lg shadow-[#FF3B3B]/30"
                      : "text-[#F5F5F5] hover:bg-gray-800 hover:text-[#FF5A5A]"
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              );
            })}

            {/* Mobile Status */}
            <div className="mt-4 mx-4 px-4 py-3 bg-gray-800 rounded-lg border border-[#FF3B3B]/30">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#FF5A5A] rounded-full animate-pulse shadow-lg shadow-[#FF5A5A]/50"></div>
                <span className="text-xs text-[#F5F5F5]">AI Agent Online & Active</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Response time: &lt;3s</p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
