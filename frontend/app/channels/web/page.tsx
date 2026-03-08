"use client";

import { useState, useEffect } from "react";
import { apiClient } from "@/lib/api";
import {
  Globe,
  Clock,
  MessageCircle,
  User,
  CheckCircle,
  AlertCircle,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";

// Simple Card component
const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white/5 border border-gray-700 rounded-xl ${className}`}>
    {children}
  </div>
);

const CardHeader = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-6 border-b border-gray-700 ${className}`}>
    {children}
  </div>
);

const CardContent = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`p-6 ${className}`}>
    {children}
  </div>
);

const CardTitle = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h3 className={`text-lg font-semibold text-[#FFFFFF] ${className}`}>
    {children}
  </h3>
);

// Simple Badge component
const Badge = ({ children, variant = "default", className = "" }: { children: React.ReactNode; variant?: "default" | "destructive"; className?: string }) => {
  const baseClasses = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium";

  const variantClasses = variant === "destructive"
    ? "bg-red-500/20 text-red-400 border border-red-500/30"
    : "bg-[#FF3B3B]/20 text-[#FF5A5A] border border-[#FF3B3B]/30";

  return (
    <span className={`${baseClasses} ${variantClasses} ${className}`}>
      {children}
    </span>
  );
};

export default function WebChannelPage() {
  const [recentTickets, setRecentTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecentTickets = async () => {
      try {
        setLoading(true);
        const response = await apiClient.getBalancedActivity();
        const activities: any[] = response.data.activities || [];
        const webTickets = activities.filter((ticket: any) => ticket.channel === 'web');
        setRecentTickets(webTickets.slice(0, 5));
        setLoading(false);
      } catch (err) {
        setError("Failed to load recent activity");
        setLoading(false);
        console.error("Error fetching tickets:", err);
      }
    };

    fetchRecentTickets();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8">
      {/* Animated background elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-[#FF3B3B]/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#FF5A5A]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-[#FF3B3B]/10 rounded-full blur-3xl animate-pulse delay-500"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-[#F5F5F5] hover:text-[#FFFFFF] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 border border-[#FF3B3B]/30 backdrop-blur-sm">
            <div className="p-2 rounded-full bg-[#FF3B3B]/30">
              <Globe className="w-5 h-5 text-[#FF5A5A]" />
            </div>
            <span className="text-[#FF5A5A] text-sm font-medium">Web Form Integration</span>
          </div>

          <h1 className="text-5xl font-bold bg-gradient-to-r from-[#FFFFFF] via-[#FF5A5A] to-[#FF3B3B] bg-clip-text text-transparent mb-6">
            Web Form Channel
          </h1>

          <p className="text-xl text-[#F5F5F5] max-w-3xl mx-auto leading-relaxed">
            Real-time web form submissions with AI-powered responses
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Instructions Card */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-black border border-[#FF3B3B]/30 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#FF3B3B]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>
            <div className="absolute -bottom-20 -left-20 w-32 h-32 rounded-full bg-[#FF5A5A]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>

            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#FFFFFF]">
                <div className="p-2 rounded-full bg-[#FF3B3B]/20 border border-[#FF3B3B]/30">
                  <MessageCircle className="w-5 h-5 text-[#FF5A5A]" />
                </div>
                <span>How to Test Web Form Channel</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 relative z-10">
              <div className="p-4 bg-gray-700/50 rounded-xl border border-gray-600">
                <h3 className="font-semibold text-[#F5F5F5] mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#FF5A5A]" />
                  Submit a Web Form
                </h3>
                <p className="text-[#F5F5F5] text-sm">
                  Submit a form on your website that connects to our support system
                </p>
                <p className="text-gray-500 text-xs mt-2">
                  Use the form at <Link href="/support" className="text-[#FF5A5A] hover:underline">/support</Link> for testing
                </p>
              </div>

              <div className="p-4 bg-gray-700/50 rounded-xl border border-gray-600">
                <h3 className="font-semibold text-[#F5F5F5] mb-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-400" />
                  Automatic Processing
                </h3>
                <p className="text-[#F5F5F5] text-sm">
                  Our AI will automatically:
                </p>
                <ul className="text-[#F5F5F5] text-sm mt-2 space-y-1 ml-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    Create a ticket with channel="web"
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    Process with AI agent
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    Reply via your website
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    Mark conversation as resolved
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-gray-700/50 rounded-xl border border-gray-600">
                <h3 className="font-semibold text-[#F5F5F5] mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-400" />
                  Note
                </h3>
                <p className="text-[#F5F5F5] text-sm">
                  This channel uses direct API integration - no manual form submission required.
                  Customers submit forms directly through your website interface.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity Card */}
          <Card className="bg-gradient-to-br from-gray-900/80 to-black border border-[#FF3B3B]/30 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 hover:scale-[1.01] transition-all duration-300 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-[#FF5A5A]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>
            <div className="absolute -bottom-20 -left-20 w-32 h-32 rounded-full bg-[#FF3B3B]/10 group-hover:scale-150 group-hover:opacity-20 transition-all duration-1000"></div>

            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-[#FFFFFF]">
                <div className="p-2 rounded-full bg-[#FF5A5A]/20 border border-[#FF5A5A]/30">
                  <Clock className="w-5 h-5 text-[#FF5A5A]" />
                </div>
                <span>Recent Web Form Activity</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4 relative z-10">
              {loading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF3B3B]"></div>
                </div>
              ) : error ? (
                <div className="text-center py-8 text-[#F5F5F5]">
                  <AlertCircle className="w-12 h-12 mx-auto mb-4 text-red-400" />
                  <p>Failed to load recent activity</p>
                </div>
              ) : recentTickets.length === 0 ? (
                <div className="text-center py-8 text-[#F5F5F5]">
                  <Globe className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                  <p>No recent web form activity</p>
                  <p className="text-sm mt-2">Submit a form to test the integration!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {recentTickets.map((ticket: any) => (
                    <div key={ticket.id} className="p-4 bg-gray-700/30 rounded-lg border border-gray-600">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-[#FFFFFF] truncate max-w-[200px]">
                          {ticket.message || 'No Message'}
                        </h4>
                        <Badge
                          variant={ticket.status === 'resolved' ? 'default' : 'destructive'}
                          className="text-xs"
                        >
                          {ticket.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-[#F5F5F5]">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {ticket.customer?.split('@')[0] || ticket.customer}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {ticket.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center mb-12">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 border border-[#FF3B3B]/30 backdrop-blur-sm">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-[#F5F5F5] text-sm">
              AI-powered web form processing with no manual intervention
            </span>
          </div>
        </div>

        {/* Beautiful Footer */}
        <div className="max-w-6xl mx-auto pt-12 border-t border-gray-800">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 rounded-full bg-gradient-to-r from-gray-900 to-black border border-[#FF3B3B]/30 hover:shadow-2xl hover:shadow-[#FF3B3B]/20 transition-all duration-300">
              <div className="p-2 rounded-full bg-gradient-to-r from-[#FF3B3B]/20 to-[#FF5A5A]/20 border border-[#FF3B3B]/30 hover:scale-110 transition-transform duration-300">
                <Globe className="w-5 h-5 text-[#FF5A5A]" />
              </div>
              <span className="text-[#FFFFFF] text-lg font-semibold hover:text-[#FF5A5A] transition-colors">Web Form Integration</span>
            </div>

            <p className="text-[#F5F5F5] text-sm max-w-2xl mx-auto mb-8 hover:text-[#FFFFFF] transition-colors">
              Secure and automated web form processing with instant customer support. Real-time responses through your website interface.
            </p>

            <div className="flex flex-wrap justify-center gap-8 text-xs text-[#F5F5F5] mb-8">
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Form Processing</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">API Integration</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">AI Automation</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Webhook Sync</span>
              <span className="hover:text-[#FF5A5A] hover:scale-110 transition-all duration-300 cursor-pointer border-b border-transparent hover:border-[#FF5A5A]/50 pb-1">Real-time Response</span>
            </div>

            <div className="border-t border-gray-800 pt-8">
              <p className="text-[#F5F5F5] text-sm hover:text-[#FFFFFF] transition-colors">
                © 2026 Apex Support Web Form Integration. Built for the CRM Digital FTE Factory Final Hackathon 5.
              </p>
              <p className="text-gray-600 text-xs mt-2 hover:text-[#F5F5F5] transition-colors">
                Secure form processing with intelligent AI responses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}