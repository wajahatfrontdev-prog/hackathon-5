"use client";

import { useEffect, useState } from "react";
import { Clock, Activity as ActivityIcon, MessageSquare, Filter } from "lucide-react";
import { apiClient } from "@/lib/api";
import { RecentActivity } from "@/components/dashboard/recent-activity";

interface ActivityItem {
  id: string;
  customer: string;
  message: string;
  channel: string;
  time: string;
  sentiment: number;
  status: string;
}

export default function ActivityPage() {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchActivity = async () => {
      try {
        // Use the balanced activity endpoint to ensure all channels are represented
        const response = await apiClient.getBalancedActivity();
        setActivities(response.data.activities);
      } catch (error) {
        console.error("Failed to fetch activity:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivity();
  }, []);

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'open') return activity.status === 'open';
    if (filter === 'resolved') return activity.status === 'resolved';
    if (filter === 'escalated') return activity.status === 'escalated';
    if (filter === 'web') return activity.channel === 'web';
    if (filter === 'email') return activity.channel === 'email';
    if (filter === 'whatsapp') return activity.channel === 'whatsapp';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black relative">
      {/* Animated background */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#FF3B3B]/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF5A5A]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="relative z-10 p-4 sm:p-6 md:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8 md:mb-10 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#FF5A5A] to-[#FF3B3B] bg-clip-text text-transparent mb-3 sm:mb-4">
            Activity Feed
          </h1>
          <p className="text-sm sm:text-base text-[#F5F5F5] max-w-2xl mx-auto px-4">
            Track all customer interactions and support requests in real-time
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4 px-2">
          {[
            { key: 'all', label: 'All Activity', icon: ActivityIcon },
            { key: 'open', label: 'Open', icon: MessageSquare },
            { key: 'resolved', label: 'Resolved', icon: MessageSquare, color: 'green' },
            { key: 'escalated', label: 'Escalated', icon: MessageSquare, color: 'orange' },
            { key: 'web', label: 'Web', icon: MessageSquare, color: 'blue' },
            { key: 'email', label: 'Email', icon: MessageSquare, color: 'amber' },
            { key: 'whatsapp', label: 'WhatsApp', icon: MessageSquare, color: 'green' },
          ].map(({ key, label, icon: Icon, color }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all duration-200 text-xs sm:text-sm ${
                filter === key
                  ? color === 'green' ? 'bg-green-500/20 border-green-500/50 text-green-400' :
                    color === 'orange' ? 'bg-orange-500/20 border-orange-500/50 text-orange-400' :
                    color === 'blue' ? 'bg-blue-500/20 border-blue-500/50 text-blue-400' :
                    color === 'amber' ? 'bg-amber-500/20 border-amber-500/50 text-amber-400' :
                    'bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 border-[#FF3B3B]/50 text-[#FF5A5A]'
                  : 'bg-gray-800/50 border-gray-700 text-[#F5F5F5] hover:border-[#FF3B3B]/30'
              }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="whitespace-nowrap">{label}</span>
            </button>
          ))}
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8 px-2">
          <div className="bg-gradient-to-br from-gray-900/80 to-black rounded-xl p-3 sm:p-4 border border-[#FF3B3B]/30">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-full bg-[#FF3B3B]/20 border border-[#FF3B3B]/30">
                <ActivityIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF5A5A]" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#FFFFFF]">{activities.length}</p>
                <p className="text-xs text-[#F5F5F5]">Total</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-900/80 to-black rounded-xl p-3 sm:p-4 border border-[#FF3B3B]/30">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-full bg-orange-500/20 border border-orange-500/30">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  {activities.filter(a => a.status === 'open').length}
                </p>
                <p className="text-xs text-[#F5F5F5]">Open</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-900/80 to-black rounded-xl p-3 sm:p-4 border border-[#FF3B3B]/30">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-full bg-green-500/20 border border-green-500/30">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  {activities.filter(a => a.status === 'resolved').length}
                </p>
                <p className="text-xs text-[#F5F5F5]">Resolved</p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-gray-900/80 to-black rounded-xl p-3 sm:p-4 border border-[#FF3B3B]/30">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="p-1.5 sm:p-2 rounded-full bg-red-500/20 border border-red-500/30">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-red-400" />
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                  {activities.filter(a => a.status === 'escalated').length}
                </p>
                <p className="text-xs text-[#F5F5F5]">Escalated</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activity List */}
        <div className="max-w-6xl mx-auto px-2">
          <RecentActivity activities={filteredActivities} loading={loading} />
        </div>

        {/* Beautiful Footer */}
        <div className="max-w-6xl mx-auto mt-20 pt-12 border-t border-gray-800">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-gray-900 to-black border border-[#FF3B3B]/30 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-300">
              <div className="p-2 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 border border-[#FF3B3B]/30 hover:scale-110 transition-transform duration-300">
                <ActivityIcon className="w-5 h-5 text-[#FF5A5A]" />
              </div>
              <span className="text-[#FFFFFF] text-lg font-semibold hover:text-[#FF5A5A] transition-colors">Real-Time Activity Feed</span>
            </div>

            <p className="text-[#F5F5F5] text-sm max-w-2xl mx-auto mb-8 hover:text-[#FFFFFF] transition-colors">
              Live tracking of all customer interactions across channels. Transparent visibility into AI agent performance.
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-xs text-[#F5F5F5] mb-8">
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Live Tracking</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Channel Activity</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Status Updates</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Performance Logs</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">AI Transparency</span>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-[#F5F5F5] text-sm hover:text-[#FFFFFF] transition-colors">
                © 2026 Apex Support Activity Monitoring. Built for the CRM Digital FTE Factory Final Hackathon 5.
              </p>
              <p className="text-gray-600 text-xs mt-2 hover:text-[#F5F5F5] transition-colors">
                Real-time visibility into customer engagement across all channels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
