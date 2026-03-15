"use client";

import { useEffect, useState } from "react";
import { Mail, Eye, MessageSquare, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

interface Sub { _id: string; name: string; email: string; phone: string; message: string; status: "new" | "read" | "replied"; createdAt: string; }

export default function ContactsPage() {
  const [subs, setSubs] = useState<Sub[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Sub | null>(null);

  useEffect(() => { fetch("/api/contact").then((r) => r.json()).then(setSubs).finally(() => setLoading(false)); }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch("/api/contact", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    if (res.ok) {
      setSubs((prev) => prev.map((s) => (s._id === id ? { ...s, status: status as Sub["status"] } : s)));
      if (selected?._id === id) setSelected({ ...selected, status: status as Sub["status"] });
    }
  }

  const filtered = filter === "all" ? subs : subs.filter((s) => s.status === filter);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-pulse text-gray-400">Loading...</div></div>;

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-[#1e3a5f]">Contact Submissions</h1><p className="text-gray-500 text-sm mt-1">{subs.length} total</p></div>

      <div className="flex gap-2">
        {["all", "new", "read", "replied"].map((f) => (
          <Button key={f} variant={filter === f ? "default" : "ghost"} size="sm" onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f !== "all" && <span className="ml-1 text-xs opacity-70">({subs.filter((s) => s.status === f).length})</span>}
          </Button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-3 max-h-[calc(100vh-250px)] overflow-y-auto">
          {filtered.length === 0 ? <p className="text-gray-400 text-center py-10">No submissions.</p> : filtered.map((s) => (
            <Card key={s._id} className={`cursor-pointer hover:shadow-md transition-all ${selected?._id === s._id ? "ring-2 ring-[#1e3a5f]" : ""}`}
              onClick={() => { setSelected(s); if (s.status === "new") updateStatus(s._id, "read"); }}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[#1e3a5f] text-sm truncate">{s.name}</span>
                      <Badge variant={s.status}>{s.status}</Badge>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{s.email}</p>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-1">{s.message}</p>
                  </div>
                  <span className="text-xs text-gray-400 shrink-0 ml-2">{formatDate(s.createdAt)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {selected ? (
          <Card className="sticky top-6">
            <CardHeader><CardTitle className="flex items-center gap-2"><MessageSquare className="h-5 w-5 text-[#c9a84c]" />Message Details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs text-gray-500 uppercase">Name</label><p className="text-sm font-medium">{selected.name}</p></div>
                <div><label className="text-xs text-gray-500 uppercase">Status</label><div className="mt-1"><Badge variant={selected.status}>{selected.status}</Badge></div></div>
                <div><label className="text-xs text-gray-500 uppercase">Email</label><p className="text-sm">{selected.email}</p></div>
                <div><label className="text-xs text-gray-500 uppercase">Phone</label><p className="text-sm">{selected.phone}</p></div>
              </div>
              <div><label className="text-xs text-gray-500 uppercase">Message</label><p className="text-sm mt-1 bg-gray-50 rounded-lg p-4">{selected.message}</p></div>
              <div><label className="text-xs text-gray-500 uppercase">Received</label><p className="text-sm">{formatDate(selected.createdAt)}</p></div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" onClick={() => updateStatus(selected._id, "read")} disabled={selected.status === "read"}><Eye className="h-4 w-4" /> Mark Read</Button>
                <Button size="sm" onClick={() => updateStatus(selected._id, "replied")} disabled={selected.status === "replied"}><CheckCircle className="h-4 w-4" /> Mark Replied</Button>
                <Button size="sm" variant="outline" asChild><a href={`mailto:${selected.email}`}><Mail className="h-4 w-4" /> Reply</a></Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex items-center justify-center h-64"><p className="text-gray-400 text-sm">Select a submission to view</p></Card>
        )}
      </div>
    </div>
  );
}
