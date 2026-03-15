"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Mail, FileText, GraduationCap, Eye, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Analytics {
  totalContacts: number;
  unreadContacts: number;
  totalPosts: number;
  totalCourses: number;
  totalVisits: number;
  visitsByDay: { _id: string; count: number }[];
  topPages: { _id: string; count: number }[];
}

function buildLast30Days(visitsByDay: { _id: string; count: number }[]) {
  const map = new Map(visitsByDay.map((d) => [d._id, d.count]));
  const days: { date: string; label: string; count: number }[] = [];

  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split("T")[0];
    const label = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    days.push({ date: key, label, count: map.get(key) || 0 });
  }
  return days;
}

export default function DashboardPage() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/analytics", { credentials: "include" })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-gray-400">Loading dashboard...</div>
      </div>
    );
  if (error || !data)
    return <div className="text-red-500">Failed to load analytics: {error}</div>;

  const stats = [
    { label: "Total Contacts", value: data.totalContacts, icon: MessageSquare, color: "bg-blue-50 text-blue-600" },
    { label: "Unread Messages", value: data.unreadContacts, icon: Mail, color: "bg-amber-50 text-amber-600" },
    { label: "Blog Posts", value: data.totalPosts, icon: FileText, color: "bg-emerald-50 text-emerald-600" },
    { label: "Active Courses", value: data.totalCourses, icon: GraduationCap, color: "bg-purple-50 text-purple-600" },
    { label: "Visits (30d)", value: data.totalVisits, icon: Eye, color: "bg-rose-50 text-rose-600" },
  ];

  const days = buildLast30Days(data.visitsByDay);
  const maxV = Math.max(...days.map((d) => d.count), 1);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#1e3a5f]">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back, Admin</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1e3a5f]">{s.value}</div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Visitor Chart — full 30-day bar chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="h-5 w-5 text-[#c9a84c]" />
              Visitors (Last 30 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.totalVisits === 0 ? (
              <p className="text-gray-400 text-sm text-center py-8">
                No visit data yet. Visit the public pages to generate traffic.
              </p>
            ) : (
              <div>
                {/* Y-axis max label */}
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>{maxV} visits</span>
                  <span>last 30 days</span>
                </div>

                {/* Bars */}
                <div className="flex items-end gap-[2px] h-44 border-b border-gray-200">
                  {days.map((d) => (
                    <div key={d.date} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                      {/* Tooltip */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#1e3a5f] text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                        {d.label}: {d.count}
                      </div>
                      <div
                        className={`w-full rounded-t transition-colors cursor-default ${
                          d.count > 0
                            ? "bg-[#1e3a5f]/70 hover:bg-[#c9a84c]"
                            : "bg-gray-100"
                        }`}
                        style={{
                          height: d.count > 0 ? `${Math.max((d.count / maxV) * 100, 6)}%` : "2px",
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* X-axis labels — show every 5th day */}
                <div className="flex mt-1">
                  {days.map((d, i) => (
                    <div key={d.date} className="flex-1 text-center">
                      {i % 5 === 0 ? (
                        <span className="text-[10px] text-gray-400">{d.label}</span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Top Pages */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Eye className="h-5 w-5 text-[#c9a84c]" />
              Top Pages
            </CardTitle>
          </CardHeader>
          <CardContent>
            {data.topPages.length === 0 ? (
              <p className="text-gray-400 text-sm text-center py-8">No data yet.</p>
            ) : (
              <div className="space-y-3">
                {data.topPages.map((p, i) => {
                  const topCount = data.topPages[0].count;
                  return (
                    <div key={p._id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm text-gray-700 font-mono">{p._id}</span>
                        <span className="text-sm font-semibold text-[#1e3a5f]">{p.count}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#1e3a5f]"
                          style={{
                            width: `${(p.count / topCount) * 100}%`,
                            opacity: 1 - i * 0.15,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
