"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Edit, Trash2, Eye, EyeOff, Loader2, ArrowLeft, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatDate } from "@/lib/utils";

interface Post { _id: string; title: string; slug: string; content: string; excerpt: string; coverImage: string; published: boolean; createdAt: string; }

export default function BlogManagement() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Post | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "", excerpt: "", content: "", coverImage: "", published: false });

  const fetchPosts = useCallback(async () => { const r = await fetch("/api/blog"); setPosts(await r.json()); setLoading(false); }, []);
  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  function startCreate() { setCreating(true); setEditing(null); setForm({ title: "", excerpt: "", content: "", coverImage: "", published: false }); }
  function startEdit(p: Post) { setEditing(p); setCreating(false); setForm({ title: p.title, excerpt: p.excerpt, content: p.content, coverImage: p.coverImage, published: p.published }); }
  function cancel() { setCreating(false); setEditing(null); }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim() || !form.excerpt.trim()) return;
    setSaving(true);
    if (editing) {
      await fetch(`/api/blog/${editing.slug}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    } else {
      await fetch("/api/blog", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    }
    cancel(); setSaving(false); fetchPosts();
  }

  async function togglePublished(p: Post) { await fetch(`/api/blog/${p.slug}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ published: !p.published }) }); fetchPosts(); }
  async function deletePost(slug: string) { if (!confirm("Delete this post?")) return; await fetch(`/api/blog/${slug}`, { method: "DELETE" }); fetchPosts(); }

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-pulse text-gray-400">Loading...</div></div>;

  if (creating || editing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={cancel}><ArrowLeft className="h-4 w-4" /> Back</Button>
          <h1 className="text-2xl font-bold text-[#1e3a5f]">{editing ? "Edit Post" : "New Post"}</h1>
        </div>
        <form onSubmit={handleSave} className="space-y-5 max-w-4xl">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Excerpt *</label><Textarea value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} required rows={2} /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Cover Image URL</label><Input value={form.coverImage} onChange={(e) => setForm({ ...form, coverImage: e.target.value })} placeholder="https://..." /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Content * (HTML supported)</label><Textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required rows={12} /></div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="w-4 h-4 rounded" />
            <span className="text-sm font-medium text-gray-700">Publish immediately</span>
          </label>
          <div className="flex gap-3">
            <Button type="submit" disabled={saving}>{saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : editing ? "Update Post" : "Create Post"}</Button>
            <Button type="button" variant="outline" onClick={cancel}>Cancel</Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-[#1e3a5f]">Blog Posts</h1><p className="text-gray-500 text-sm mt-1">{posts.length} posts</p></div>
        <Button onClick={startCreate}><Plus className="h-4 w-4" /> New Post</Button>
      </div>
      {posts.length === 0 ? (
        <Card><CardContent className="p-10 text-center"><p className="text-gray-400 mb-4">No posts yet.</p><Button onClick={startCreate}><Plus className="h-4 w-4" /> Create First Post</Button></CardContent></Card>
      ) : (
        <div className="space-y-3">
          {posts.map((p) => (
            <Card key={p._id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[#1e3a5f] text-sm truncate">{p.title}</h3>
                    <Badge variant={p.published ? "published" : "draft"}>{p.published ? "Published" : "Draft"}</Badge>
                  </div>
                  <p className="text-xs text-gray-500">{formatDate(p.createdAt)} &middot; /{p.slug}</p>
                </div>
                <div className="flex items-center gap-1 ml-4">
                  <Button size="icon" variant="ghost" onClick={() => togglePublished(p)} title={p.published ? "Unpublish" : "Publish"}>{p.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</Button>
                  <Button size="icon" variant="ghost" onClick={() => startEdit(p)}><Edit className="h-4 w-4" /></Button>
                  <Button size="icon" variant="ghost" onClick={() => deletePost(p.slug)} className="text-red-500 hover:text-red-700"><Trash2 className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
