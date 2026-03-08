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
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Channels", href: "/", icon: Home },
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Activity", href: "/activity", icon: Activity },
  { name: "Conversations", href: "/conversations", icon: MessageSquare },
  { name: "Support Form", href: "/support", icon: MessageSquare },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Reports", href: "/reports", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ isMobile = false, onToggle }: { isMobile?: boolean; onToggle?: () => void }) {
  const pathname = usePathname();

  return (
    <div className={`${isMobile ? 'w-64 h-full absolute inset-y-0 z-50' : 'w-64'} bg-black border-r border-gray-800 flex flex-col h-full`}>
      {/* Logo */}
      <div className="p-6 border-b border-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-[#FF3B3B] to-[#FF5A5A] rounded-lg flex items-center justify-center shadow-lg shadow-[#FF3B3B]/30">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#FFFFFF]">Apex Support</h1>
            <p className="text-xs text-[#F5F5F5]">Customer Success</p>
          </div>
        </div>

        {/* Close button for mobile */}
        {isMobile && (
          <button
            onClick={onToggle}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            <svg className="w-6 h-6 text-[#F5F5F5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => isMobile && onToggle && onToggle()} // Close sidebar on mobile when clicking a link
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] text-white shadow-lg shadow-[#FF3B3B]/30"
                  : "text-[#F5F5F5] hover:bg-gray-800 hover:text-[#FF5A5A] hover:shadow-md hover:shadow-[#FF3B3B]/10"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="bg-gradient-to-br from-gray-900/80 to-black rounded-lg p-4 border border-[#FF3B3B]/30">
          <h3 className="text-sm font-semibold text-[#FFFFFF] mb-1">
            AI Agent Status
          </h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#FF5A5A] rounded-full animate-pulse shadow-lg shadow-[#FF5A5A]/50"></div>
            <span className="text-xs text-[#F5F5F5]">Online & Active</span>
          </div>
          <p className="text-xs text-[#F5F5F5] mt-2">
            Response time: &lt;3s
          </p>
        </div>
      </div>
    </div>
  );
}
