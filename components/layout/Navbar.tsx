"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Mountain, ChevronDown } from "lucide-react";
import { cn, getFlagUrl } from "@/lib/utils";

interface NavChild {
  href: string;
  label: string;
  flagSlug?: string;
}

interface NavItem {
  href?: string;
  label: string;
  children?: NavChild[];
}

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  {
    label: "Destinations",
    children: [
      { href: "/destinations", label: "All Destinations" },
      { href: "/destinations/japan", label: "Japan", flagSlug: "japan" },
      { href: "/destinations/australia", label: "Australia", flagSlug: "australia" },
      { href: "/destinations/uk", label: "United Kingdom", flagSlug: "uk" },
      { href: "/destinations/usa-canada", label: "USA & Canada", flagSlug: "usa-canada" },
      { href: "/destinations/new-zealand", label: "New Zealand", flagSlug: "new-zealand" },
      { href: "/destinations/south-korea", label: "South Korea", flagSlug: "south-korea" },
    ],
  },
  {
    label: "Courses",
    children: [
      { href: "/courses", label: "All Courses" },
      { href: "/courses?type=japanese-language", label: "Japanese Language" },
      { href: "/courses?type=korean-language", label: "Korean Language" },
      { href: "/courses?type=ielts-prep", label: "IELTS Preparation" },
      { href: "/courses?type=pte-prep", label: "PTE Preparation" },
      { href: "/courses?type=gre-sat-prep", label: "GRE / SAT Prep" },
    ],
  },
  { href: "/visa-assistance", label: "Visa Assistance" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

function Dropdown({ item, path }: { item: NavItem; path: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const timeout = useRef<NodeJS.Timeout>(undefined);

  const isActive = item.children?.some((c) => path === c.href || path.startsWith(c.href.split("?")[0]));

  function enter() { clearTimeout(timeout.current); setOpen(true); }
  function leave() { timeout.current = setTimeout(() => setOpen(false), 150); }

  useEffect(() => () => clearTimeout(timeout.current), []);

  return (
    <div ref={ref} className="relative" onMouseEnter={enter} onMouseLeave={leave}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors",
          isActive ? "text-[#1e3a5f]" : "text-gray-600 hover:text-[#1e3a5f]"
        )}
      >
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
        {isActive && (
          <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#c9a84c] rounded-full" />
        )}
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-lg shadow-lg border border-gray-100 py-1 z-50">
          {item.children!.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-sm transition-colors",
                path === c.href || path === c.href.split("?")[0]
                  ? "bg-[#1e3a5f]/10 text-[#1e3a5f] font-medium"
                  : "text-gray-600 hover:bg-[#1e3a5f]/5 hover:text-[#1e3a5f]"
              )}
            >
              {c.flagSlug && (
                <Image src={getFlagUrl(c.flagSlug)} alt={c.label} width={20} height={15} className="rounded-sm" />
              )}
              {c.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 10);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "sticky top-0 z-50 bg-white/95 backdrop-blur border-b transition-shadow duration-300",
        scrolled ? "shadow-md border-gray-200" : "shadow-none border-gray-100"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <Mountain className="h-8 w-8 text-[#1e3a5f] group-hover:text-[#c9a84c] transition-colors" />
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[#1e3a5f] leading-tight" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>Himalayan Bridge</span>
              <span className="text-[10px] text-[#c9a84c] font-medium tracking-wider uppercase">Education</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) =>
              item.children ? (
                <Dropdown key={item.label} item={item} path={path} />
              ) : (
                <Link
                  key={item.href}
                  href={item.href!}
                  className={cn(
                    "relative px-3 py-2 text-sm font-medium transition-colors",
                    path === item.href ? "text-[#1e3a5f]" : "text-gray-600 hover:text-[#1e3a5f]"
                  )}
                >
                  {item.label}
                  {path === item.href && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#c9a84c] rounded-full" />
                  )}
                </Link>
              )
            )}
          </div>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white px-4 py-3 space-y-1">
          {navItems.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}
                  className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-sm font-medium text-gray-600"
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", mobileExpanded === item.label && "rotate-180")} />
                </button>
                {mobileExpanded === item.label && (
                  <div className="ml-4 space-y-1">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-lg text-sm",
                          path === c.href ? "text-[#c9a84c] font-medium" : "text-gray-500"
                        )}
                      >
                        {c.flagSlug && (
                          <Image src={getFlagUrl(c.flagSlug)} alt={c.label} width={20} height={15} className="rounded-sm" />
                        )}
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-lg text-sm font-medium",
                  path === item.href
                    ? "text-[#1e3a5f] border-l-2 border-[#c9a84c]"
                    : "text-gray-600"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
}
