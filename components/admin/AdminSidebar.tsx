"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, MessageSquare, FileText, GraduationCap, Globe, LogOut, Mountain, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const links = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/dashboard/contacts", label: "Contacts", icon: MessageSquare },
  { href: "/admin/dashboard/blog", label: "Blog Posts", icon: FileText },
  { href: "/admin/dashboard/courses", label: "Courses", icon: GraduationCap },
  { href: "/admin/dashboard/destinations", label: "Destinations", icon: Globe },
];

export function AdminSidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  const nav = (
    <>
      <div className="p-4 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2">
          <Mountain className="h-7 w-7 text-[#c9a84c]" />
          <div><div className="font-bold text-white text-sm">Himalayan Bridge</div><div className="text-[10px] text-[#c9a84c]">Admin Panel</div></div>
        </Link>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}
            className={cn("flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
              path === l.href ? "bg-white/15 text-white" : "text-gray-300 hover:text-white hover:bg-white/10")}>
            <l.icon className="h-5 w-5" />{l.label}
          </Link>
        ))}
      </nav>
      <div className="p-3 border-t border-white/10">
        <button onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 cursor-pointer">
          <LogOut className="h-5 w-5" />Sign Out
        </button>
      </div>
    </>
  );

  return (
    <>
      <button onClick={() => setOpen(!open)} className="md:hidden fixed top-4 left-4 z-50 p-2 bg-[#1e3a5f] text-white rounded-lg shadow-lg">
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      {open && <div className="md:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setOpen(false)} />}
      <aside className={cn("fixed md:static z-40 h-screen w-64 bg-[#1e3a5f] flex flex-col transition-transform md:translate-x-0", open ? "translate-x-0" : "-translate-x-full")}>
        {nav}
      </aside>
    </>
  );
}
