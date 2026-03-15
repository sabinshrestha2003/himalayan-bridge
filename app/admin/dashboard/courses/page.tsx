"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Edit, Trash2, ToggleLeft, ToggleRight, Loader2, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface Course { _id: string; title: string; description: string; duration: string; schedule: string; fee: string; level: string; type: string; isActive: boolean; }
type Form = { title: string; description: string; duration: string; schedule: string; fee: string; level: string; type: string; isActive: boolean };
const empty: Form = { title: "", description: "", duration: "", schedule: "", fee: "", level: "beginner", type: "japanese-language", isActive: true };

const COURSE_TYPES = [
  { value: "japanese-language", label: "Japanese Language" },
  { value: "korean-language", label: "Korean Language" },
  { value: "ielts-prep", label: "IELTS Preparation" },
  { value: "pte-prep", label: "PTE Preparation" },
  { value: "gre-sat-prep", label: "GRE / SAT Prep" },
];

export default function CoursesManagement() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<Form>(empty);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => { const r = await fetch("/api/courses"); setCourses(await r.json()); setLoading(false); }, []);
  useEffect(() => { load(); }, [load]);

  function startCreate() { setCreating(true); setEditId(null); setForm(empty); }
  function startEdit(c: Course) { setEditId(c._id); setCreating(false); setForm({ title: c.title, description: c.description, duration: c.duration, schedule: c.schedule, fee: c.fee, level: c.level, type: c.type || "japanese-language", isActive: c.isActive }); }
  function cancel() { setCreating(false); setEditId(null); setForm(empty); }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    if (editId) {
      await fetch("/api/courses", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: editId, ...form }) });
    } else {
      await fetch("/api/courses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    }
    cancel(); setSaving(false); load();
  }

  async function toggleActive(c: Course) { await fetch("/api/courses", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: c._id, isActive: !c.isActive }) }); load(); }
  async function del(id: string) { if (!confirm("Delete this course?")) return; await fetch("/api/courses", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); load(); }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-pulse text-gray-400">Loading...</div></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[#1e3a5f]">Courses</h1><p className="text-gray-500 text-sm mt-1">{courses.length} courses</p></div>
        {!creating && !editId && <Button onClick={startCreate}><Plus className="h-4 w-4" /> Add Course</Button>}
      </div>

      {(creating || editId) && (
        <Card><CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-[#1e3a5f]">{editId ? "Edit Course" : "New Course"}</h2>
            <Button size="icon" variant="ghost" onClick={cancel}><X className="h-4 w-4" /></Button>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required placeholder="e.g. JLPT N5 Preparation" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Level *</label>
                <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value })} className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]">
                  <option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option>
                </select>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="flex h-10 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a5f]">
                  {COURSE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Description *</label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required rows={3} /></div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Duration *</label><Input value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} required placeholder="3 months" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Schedule *</label><Input value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} required placeholder="Sun-Fri, 7-9 AM" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Fee *</label><Input value={form.fee} onChange={(e) => setForm({ ...form, fee: e.target.value })} required placeholder="NPR 15,000" /></div>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="w-4 h-4 rounded" />
              <span className="text-sm font-medium text-gray-700">Active</span>
            </label>
            <div className="flex gap-3">
              <Button type="submit" disabled={saving}>{saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : editId ? "Update" : "Create"}</Button>
              <Button type="button" variant="outline" onClick={cancel}>Cancel</Button>
            </div>
          </form>
        </CardContent></Card>
      )}

      {courses.length === 0 && !creating ? (
        <Card><CardContent className="p-10 text-center"><p className="text-gray-400 mb-4">No courses yet.</p><Button onClick={startCreate}><Plus className="h-4 w-4" /> Add First Course</Button></CardContent></Card>
      ) : (
        <div className="space-y-3">
          {courses.map((c) => (
            <Card key={c._id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[#1e3a5f] text-sm truncate">{c.title}</h3>
                    <Badge variant={c.level}>{c.level}</Badge>
                    <Badge variant="beginner" className="text-xs">{COURSE_TYPES.find((t) => t.value === c.type)?.label || c.type || "Japanese"}</Badge>
                    <Badge variant={c.isActive ? "active" : "inactive"}>{c.isActive ? "Active" : "Inactive"}</Badge>
                  </div>
                  <p className="text-xs text-gray-500">{c.duration} &middot; {c.schedule} &middot; {c.fee}</p>
                </div>
                <div className="flex items-center gap-1 ml-4">
                  <Button size="icon" variant="ghost" onClick={() => toggleActive(c)}>{c.isActive ? <ToggleRight className="h-4 w-4 text-green-600" /> : <ToggleLeft className="h-4 w-4 text-gray-400" />}</Button>
                  <Button size="icon" variant="ghost" onClick={() => startEdit(c)}><Edit className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => del(c._id)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
