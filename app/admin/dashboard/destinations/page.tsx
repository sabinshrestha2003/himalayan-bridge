"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, Loader2, X, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Destination {
  _id: string;
  country: string;
  title: string;
  flag: string;
  isActive: boolean;
  universities: any[];
  visaSteps: any[];
}

type Form = { country: string; title: string; flag: string; isActive: boolean };
const empty: Form = { country: "", title: "", flag: "", isActive: true };

export default function DestinationsManagement() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Form>(empty);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    const r = await fetch("/api/destinations");
    setDestinations(await r.json());
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  function startCreate() { setCreating(true); setEditId(null); setForm(empty); }
  function startEdit(d: Destination) {
    setEditId(d._id);
    setCreating(false);
    setForm({ country: d.country, title: d.title, flag: d.flag, isActive: d.isActive });
  }
  function cancel() { setCreating(false); setEditId(null); setForm(empty); }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    if (editId) {
      await fetch("/api/destinations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editId, ...form }),
      });
    } else {
      await fetch("/api/destinations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    }
    cancel();
    setSaving(false);
    load();
  }

  async function toggleActive(d: Destination) {
    await fetch("/api/destinations", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: d._id, isActive: !d.isActive }),
    });
    load();
  }

  async function del(id: string) {
    if (!confirm("Delete this destination? This cannot be undone.")) return;
    await fetch("/api/destinations", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-pulse text-gray-400">Loading...</div></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">Destinations</h1>
          <p className="text-gray-500 text-sm mt-1">{destinations.length} destinations</p>
        </div>
        {!creating && !editId && <Button onClick={startCreate}><Plus className="h-4 w-4" /> Add Destination</Button>}
      </div>

      {(creating || editId) && (
        <Card><CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1e3a5f]">{editId ? "Edit Destination" : "New Destination"}</h2>
            <Button size="icon" variant="ghost" onClick={cancel}><X className="h-4 w-4" /></Button>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Country Slug *</label>
                <Input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} required placeholder="e.g. australia" disabled={!!editId} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Display Title *</label>
                <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="e.g. Australia" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Flag Emoji *</label>
                <Input value={form.flag} onChange={(e) => setForm({ ...form, flag: e.target.value })} required placeholder="e.g. 🇦🇺" />
              </div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded" />
              <span className="text-sm font-medium text-gray-700">Active</span>
            </label>
            <p className="text-xs text-gray-400">To edit visa steps, documents, universities, and costs — update directly in the database or use the seed script.</p>
            <div className="flex gap-3">
              <Button type="submit" disabled={saving}>{saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : editId ? "Update" : "Create"}</Button>
              <Button type="button" variant="outline" onClick={cancel}>Cancel</Button>
            </div>
          </form>
        </CardContent></Card>
      )}

      {destinations.length === 0 && !creating ? (
        <Card><CardContent className="p-10 text-center"><p className="text-gray-400 mb-4">No destinations yet.</p><Button onClick={startCreate}><Plus className="h-4 w-4" /> Add First Destination</Button></CardContent></Card>
      ) : (
        <div className="space-y-3">
          {destinations.map((d) => (
            <Card key={d._id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{d.flag}</span>
                    <h3 className="font-semibold text-[#1e3a5f] text-sm">{d.title}</h3>
                    <Badge variant={d.isActive ? "active" : "inactive"}>{d.isActive ? "Active" : "Inactive"}</Badge>
                  </div>
                  <p className="text-xs text-gray-500">
                    /{d.country} · {d.universities?.length || 0} universities · {d.visaSteps?.length || 0} visa steps
                  </p>
                </div>
                <div className="flex items-center gap-1 ml-4">
                  <Button size="icon" variant="ghost" onClick={() => toggleActive(d)}>
                    {d.isActive ? <ToggleRight className="h-4 w-4 text-green-600" /> : <ToggleLeft className="h-4 w-4 text-gray-400" />}
                  </Button>
                  <Button size="icon" variant="ghost" onClick={() => startEdit(d)}><Edit className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => del(d._id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
