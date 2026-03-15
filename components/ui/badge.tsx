import { cn } from "@/lib/utils";

const colors: Record<string, string> = {
  new: "bg-blue-100 text-blue-800",
  read: "bg-yellow-100 text-yellow-800",
  replied: "bg-green-100 text-green-800",
  beginner: "bg-emerald-100 text-emerald-800",
  intermediate: "bg-amber-100 text-amber-800",
  advanced: "bg-rose-100 text-rose-800",
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-500",
  published: "bg-green-100 text-green-800",
  draft: "bg-gray-100 text-gray-500",
};

export function Badge({ children, variant = "new", className }: {
  children: React.ReactNode;
  variant?: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", colors[variant] || colors.new, className)}>
      {children}
    </span>
  );
}
