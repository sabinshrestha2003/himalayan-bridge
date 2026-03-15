"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function BlogSearch({ initial }: { initial?: string }) {
  const [q, setQ] = useState(initial || "");
  const router = useRouter();
  const sp = useSearchParams();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(sp.toString());
    q ? params.set("search", q) : params.delete("search");
    router.push(`/blog?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSearch} className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
      <Input placeholder="Search articles..." value={q} onChange={(e) => setQ(e.target.value)} className="pl-10" />
    </form>
  );
}
