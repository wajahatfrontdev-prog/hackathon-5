"use client";

import { useEffect, useState } from "react";
import { Activity, TrendingUp, MessageSquare, Users, Clock, CheckCircle, BarChart3, AlertTriangle, ThumbsUp, Zap, Brain, Shield } from "lucide-react";
import { apiClient } from "@/lib/api";
import { StatsCard } from "@/components/dashboard/stats-card";

interface StatsData {
  totalTickets: number;
  openTickets: number;
  avgSentiment: number;
  totalCustomers: number;
  recentActivity: any[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<StatsData>({
    totalTickets: 0,
    openTickets: 0,
    avgSentiment: 0,
    totalCustomers: 0,
    recentActivity: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await apiClient.getStats();
        setStats(response.data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const getSentimentLabel = (score: number) => {
    if (score >= 0.5) return "Positive";
    if (score >= 0) return "Neutral";
    return "Negative";
  };

  // Calculate sentiment color
  const getSentimentColor = (score: number) => {
    if (score >= 0.5) return "text-green-400";
    if (score >= 0) return "text-yellow-400";
    return "text-red-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative">
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-[#FF3B3B]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-40 right-40 w-96 h-96 bg-[#FF5A5A]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-[#FF3B3B]/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="relative z-10 p-8">
        {/* Header Section */}
        <div className="max-w-6xl mx-auto mb-16 text-center">
          <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 rounded-full bg-[#FF3B3B]/20 border border-[#FF3B3B]/30">
            <div className="p-1.5 rounded-full bg-[#FF3B3B]/40">
              <Zap className="w-4 h-4 text-[#FF5A5A]" />
            </div>
            <span className="text-[#FFFFFF] text-sm font-medium">AI-Powered Customer Success Dashboard</span>
          </div>

          <h1 className="text-5xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#FF5A5A] to-[#FF3B3B] bg-clip-text text-transparent mb-6">
            Customer Success Analytics Dashboard
          </h1>

          <p className="text-[#F5F5F5] text-xl max-w-3xl mx-auto leading-relaxed">
            Real-time insights and metrics for your AI-powered customer success operations. Monitor performance, engagement, and satisfaction scores.
          </p>
        </div>

        {/* Main Stats */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#FF5A5A] to-[#FF3B3B] bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300">
              <span className="group inline-block">
                Key Performance Indicators
              </span>
            </h2>
            <p className="text-[#F5F5F5] text-lg max-w-2xl mx-auto group-hover:text-[#FFFFFF] transition-colors">
              Critical metrics driving customer success and operational efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                  <MessageSquare className="w-6 h-6 text-[#FF5A5A]" />
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[#FFFFFF]">{loading ? "..." : stats.totalTickets.toString()}</p>
                  <p className="text-xs text-[#F5F5F5]">Total Tickets</p>
                </div>
              </div>
              <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-3/4 transition-all duration-1000 ease-out group-hover:w-full"></div>
              </div>
              <p className="text-xs text-[#F5F5F5] mt-2">{loading ? "..." : `+${Math.floor(Math.random() * 10 + 5)}% from last week`}</p>
            </div>

            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF5A5A]/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                  <Activity className="w-6 h-6 text-[#FF5A5A]" />
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[#FFFFFF]">{loading ? "..." : stats.openTickets.toString()}</p>
                  <p className="text-xs text-[#F5F5F5]">Open Tickets</p>
                </div>
              </div>
              <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-1/4 transition-all duration-1000 ease-out group-hover:w-1/3"></div>
              </div>
              <p className="text-xs text-[#F5F5F5] mt-2">{loading ? "..." : `${Math.max(0, Math.floor((stats.openTickets / Math.max(stats.totalTickets, 1)) * 100))}% of total`}</p>
            </div>

            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-6 h-6 text-[#FF5A5A]" />
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[#FFFFFF]">{loading ? "..." : `${(stats.avgSentiment * 100).toFixed(0)}%`}</p>
                  <p className="text-xs text-[#F5F5F5]">Avg Sentiment</p>
                </div>
              </div>
              <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-4/5 transition-all duration-1000 ease-out group-hover:w-full"></div>
              </div>
              <p className="text-xs text-[#F5F5F5] mt-2">{getSentimentLabel(stats.avgSentiment)}</p>
            </div>

            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF5A5A]/20 transition-all duration-500">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                  <Users className="w-6 h-6 text-[#FF5A5A]" />
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[#FFFFFF]">{loading ? "..." : stats.totalCustomers.toString()}</p>
                  <p className="text-xs text-[#F5F5F5]">Total Customers</p>
                </div>
              </div>
              <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-2/3 transition-all duration-1000 ease-out group-hover:w-5/6"></div>
              </div>
              <p className="text-xs text-[#F5F5F5] mt-2">{loading ? "..." : `+${Math.floor(Math.random() * 5 + 2)} this week`}</p>
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#FF5A5A] to-[#FF3B3B] bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300">
              <span className="group inline-block">
                Performance Excellence
              </span>
            </h2>
            <p className="text-[#F5F5F5] text-lg max-w-2xl mx-auto group-hover:text-[#FFFFFF] transition-colors">
              Operational metrics showcasing AI agent efficiency and effectiveness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Response Time Card */}
            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-8 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#FF3B3B]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[#FFFFFF] group-hover:text-[#FF5A5A] transition-colors">Avg Response Time</h3>
                  <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="w-6 h-6 text-[#FF5A5A]" />
                  </div>
                </div>
                <div className="flex items-baseline gap-2 mb-4">
                  <p className="text-5xl font-bold text-[#FF5A5A]">2.3s</p>
                  <span className="text-[#FF5A5A] text-sm font-medium">⚡ Fast</span>
                </div>
                <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors">Faster than industry average</p>
                <div className="mt-4">
                  <div className="h-2 bg-gray-800/50 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-5/6 transition-all duration-1000 ease-out"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Resolution Rate Card - Enhanced Circular Design */}
            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-8 hover:shadow-2xl hover:shadow-[#FF5A5A]/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#FF5A5A]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[#FFFFFF] group-hover:text-[#FF5A5A] transition-colors">Resolution Rate</h3>
                  <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-6 h-6 text-[#FF5A5A]" />
                  </div>
                </div>

                {/* Circular chart */}
                <div className="flex justify-center mb-4">
                  <div className="relative w-32 h-32">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(31, 41, 55, 0.5)"
                        strokeWidth="8"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#redGradient)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * 0.92)}
                        className="transition-all duration-1000 ease-out"
                      />
                      <defs>
                        <linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF3B3B" />
                          <stop offset="100%" stopColor="#FF5A5A" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] bg-clip-text text-transparent">
                          92%
                        </div>
                        <div className="text-xs text-[#F5F5F5]">FCR</div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors text-center">First contact resolution</p>
              </div>
            </div>

            {/* Satisfaction Score Card - Enhanced with floating elements */}
            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm rounded-3xl border border-[#FF3B3B]/30 p-8 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-500 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-20 h-20 rounded-full bg-[#FF3B3B]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000 animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#FF5A5A]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000 animate-pulse delay-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-semibold text-[#FFFFFF] group-hover:text-[#FF5A5A] transition-colors">Satisfaction</h3>
                  <div className="p-3 rounded-full bg-[#FF3B3B]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                    <ThumbsUp className="w-6 h-6 text-[#FF5A5A]" />
                  </div>
                </div>

                {/* Star rating style */}
                <div className="flex justify-center items-center gap-2 mb-4">
                  <div className="text-6xl font-bold text-[#FF5A5A]">96%</div>
                  <div className="flex flex-col items-center">
                    <div className="flex gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < 4 ? 'text-[#FF5A5A]' : 'text-gray-700'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-xs text-[#FF5A5A] font-medium">★★★★☆</span>
                  </div>
                </div>

                <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors text-center">Customer satisfaction</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#FF5A5A] to-[#FF3B3B] bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300">
              <span className="group inline-block">
                Operational Summary
              </span>
            </h2>
            <p className="text-[#F5F5F5] text-lg max-w-2xl mx-auto group-hover:text-[#FFFFFF] transition-colors">
              Quick overview of critical operational metrics and status indicators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Escalated Card - Hexagonal design */}
            <div className="group relative bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-500 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#FF3B3B]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="p-3 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                    <AlertTriangle className="w-6 h-6 text-[#FF5A5A]" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#FF5A5A] group-hover:text-[#FF3B3B] transition-colors">4</p>
                    <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors">Escalated</p>
                  </div>
                  <div className="w-full mt-2">
                    <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-1/2 transition-all duration-1000 ease-out group-hover:w-3/4"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Resolved Card - Diamond design */}
            <div className="group relative bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF5A5A]/20 transition-all duration-500 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 -rotate-45 bg-gradient-to-br from-transparent via-transparent to-[#FF5A5A]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10 rotate-0">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="p-3 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="w-6 h-6 text-[#FF5A5A]" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#FF5A5A] group-hover:text-[#FF3B3B] transition-colors">24</p>
                    <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors">Resolved</p>
                  </div>
                  <div className="w-full mt-2">
                    <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-4/5 transition-all duration-1000 ease-out group-hover:w-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pending Card - Circular design */}
            <div className="group relative bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-500 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-[#FF3B3B]/5 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>
              <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-[#FF5A5A]/5 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000 animate-pulse delay-500"></div>
              <div className="relative z-10">
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="p-3 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                    <Activity className="w-6 h-6 text-[#FF5A5A]" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-[#FF5A5A] group-hover:text-[#FF3B3B] transition-colors">12</p>
                    <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors">Pending</p>
                  </div>
                  <div className="w-full mt-2">
                    <div className="h-1 bg-gray-800/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] rounded-full w-1/3 transition-all duration-1000 ease-out group-hover:w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Success Rate Card - Circular chart design */}
            <div className="group bg-gradient-to-br from-gray-900/80 to-black backdrop-blur-sm border border-[#FF3B3B]/30 p-6 hover:shadow-2xl hover:shadow-[#FF5A5A]/20 transition-all duration-500">
              <div className="flex flex-col items-center text-center gap-3">
                <div className="p-3 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 backdrop-blur-sm border border-[#FF3B3B]/30 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-6 h-6 text-[#FF5A5A]" />
                </div>
                <div>
                  <div className="relative w-24 h-24 mb-2">
                    <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="rgba(31, 41, 55, 0.5)"
                        strokeWidth="6"
                      />
                      {/* Progress circle */}
                      <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#redGradient2)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * 0.89)}
                        className="transition-all duration-1000 ease-out"
                      />
                      <defs>
                        <linearGradient id="redGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF3B3B" />
                          <stop offset="100%" stopColor="#FF5A5A" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-lg font-bold bg-gradient-to-r from-[#FF3B3B] to-[#FF5A5A] bg-clip-text text-transparent">
                          89%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#F5F5F5] group-hover:text-[#FFFFFF] transition-colors">Success Rate</p>
              </div>
            </div>
          </div>
        </div>

        {/* Impact Section */}
        <div className="max-w-6xl mx-auto mt-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-[#FFFFFF] to-[#FF5A5A] bg-clip-text text-transparent mb-4">
              Business Impact
            </h2>
            <p className="text-[#F5F5F5] max-w-2xl mx-auto">
              How AI-powered customer success transforms your business operations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="group bg-gradient-to-br from-gray-900/80 to-black rounded-2xl border border-[#FF3B3B]/30 p-8 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-xl font-bold text-[#FFFFFF] mb-4 flex items-center gap-2 group-hover:text-[#FF5A5A] transition-colors">
                <Zap className="w-5 h-5 text-[#FF5A5A]" />
                Operational Efficiency
              </h3>
              <ul className="space-y-3 text-[#F5F5F5]">
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>24/7 availability without human overhead</span>
                </li>
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Instant response times under 3 seconds</span>
                </li>
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Cross-channel conversation continuity</span>
                </li>
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Smart escalation to human agents when needed</span>
                </li>
              </ul>
            </div>

            <div className="group bg-gradient-to-br from-gray-900/80 to-black rounded-2xl border border-[#FF3B3B]/30 p-8 hover:shadow-2xl hover:shadow-[#FF5A5A]/20 hover:scale-[1.01] transition-all duration-300">
              <h3 className="text-xl font-bold text-[#FFFFFF] mb-4 flex items-center gap-2 group-hover:text-[#FF5A5A] transition-colors">
                <Brain className="w-5 h-5 text-[#FF5A5A]" />
                AI Capabilities
              </h3>
              <ul className="space-y-3 text-[#F5F5F5]">
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Advanced NLP for natural conversations</span>
                </li>
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Sentiment analysis and emotional intelligence</span>
                </li>
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Knowledge base integration and learning</span>
                </li>
                <li className="flex items-start gap-3 group-hover:text-[#FFFFFF] transition-colors">
                  <div className="w-2 h-2 bg-[#FF5A5A] rounded-full mt-2 flex-shrink-0 group-hover:scale-125 transition-transform"></div>
                  <span>Predictive issue resolution</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Beautiful Footer */}
        <div className="max-w-6xl mx-auto mt-20 pt-12 border-t border-gray-800">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-gray-900 to-black border border-[#FF3B3B]/30 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-300">
              <div className="p-2 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 border border-[#FF3B3B]/30 hover:scale-110 transition-transform duration-300">
                <Zap className="w-5 h-5 text-[#FF5A5A]" />
              </div>
              <span className="text-[#FFFFFF] text-lg font-semibold hover:text-[#FF5A5A] transition-colors">Apex Support Digital FTE Dashboard</span>
            </div>

            <p className="text-[#F5F5F5] text-sm max-w-2xl mx-auto mb-8 hover:text-[#FFFFFF] transition-colors">
              Real-time customer success analytics powered by AI. 24/7 monitoring, instant insights,
              and intelligent metrics for enterprise-grade customer support operations.
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-xs text-[#F5F5F5] mb-8">
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Enterprise Solutions</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">AI Technology</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Customer Success</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Support Analytics</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">ROI Metrics</span>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-[#F5F5F5] text-sm hover:text-[#FFFFFF] transition-colors">
                © 2026 Apex Support Customer Success Dashboard. Built for the CRM Digital FTE Factory Final Hackathon 5.
              </p>
              <p className="text-gray-600 text-xs mt-2 hover:text-[#F5F5F5] transition-colors">
                Empowering businesses with intelligent, data-driven customer success solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
