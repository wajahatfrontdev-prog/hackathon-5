import Link from "next/link";
import { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChannelCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  status: string;
  color: "amber" | "orange" | "yellow" | "cyan" | "purple" | "pink" | "green" | "blue";
  href: string;
}

const colorClasses = {
  amber: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  orange: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  yellow: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  cyan: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  purple: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  pink: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  green: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
  blue: {
    bg: "bg-gradient-to-br from-gray-900 to-black",
    icon: "text-[#FF5A5A]",
    badge: "bg-[#FF3B3B]/20 text-[#FF5A5A] border-[#FF3B3B]/30",
    hover: "hover:border-[#FF3B3B]/50 hover:shadow-lg hover:shadow-[#FF3B3B]/30",
    glow: "hover:shadow-2xl",
  },
};

export function ChannelCard({
  icon,
  title,
  description,
  status,
  color,
  href,
}: ChannelCardProps) {
  const colors = colorClasses[color];

  return (
    <Link href={href}>
      <div className={cn(
        "group relative bg-gray-900/80 rounded-2xl border border-[#FF3B3B]/30 p-6 hover:scale-[1.03] transition-all duration-300 cursor-pointer overflow-hidden",
        colors.hover,
        colors.glow
      )}>
        {/* Animated background elements */}
        <div className={cn(
          "absolute -top-20 -right-20 w-40 h-40 rounded-full group-hover:scale-150 group-hover:opacity-30 transition-all duration-1000",
          "bg-[#FF3B3B]/10"
        )}></div>
        <div className={cn(
          "absolute -bottom-20 -left-20 w-32 h-32 rounded-full group-hover:scale-150 group-hover:opacity-30 transition-all duration-1000",
          "bg-[#FF5A5A]/10"
        )}></div>

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            {/* Circular icon container */}
            <div className={cn(
              "p-4 rounded-full backdrop-blur-sm border-2",
              "bg-[#FF3B3B]/20 border-[#FF3B3B]/40"
            )}>
              <div className={cn("transition-transform duration-300 group-hover:scale-110", colors.icon)}>
                {icon}
              </div>
            </div>
            <span
              className={cn(
                "text-xs font-medium px-3 py-1.5 rounded-full border backdrop-blur-sm",
                colors.badge
              )}
            >
              {status}
            </span>
          </div>

          <h3 className={cn(
            "text-xl font-bold mb-3 transition-colors",
            "text-[#FFFFFF] group-hover:text-[#FF5A5A]"
          )}>
            {title}
          </h3>
          <p className="text-[#F5F5F5] mb-5 line-clamp-2 group-hover:text-[#FFFFFF] transition-colors">
            {description}
          </p>

          <div className="flex items-center gap-2 text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors">
            <span className="text-sm font-medium">Get Started</span>
            <div className={cn(
              "p-1.5 rounded-full transition-all duration-300",
              "bg-[#FF3B3B]/20 text-[#FF5A5A] group-hover:bg-[#FF3B3B] group-hover:text-white"
            )}>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
