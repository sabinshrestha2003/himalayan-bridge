import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Maps country slugs/keys to flagcdn.com country codes */
const FLAG_CODES: Record<string, string> = {
  japan: "jp",
  australia: "au",
  uk: "gb",
  "usa-canada": "us",
  "new-zealand": "nz",
  "south-korea": "kr",
};

export function getFlagUrl(country: string, width = 80): string {
  const code = FLAG_CODES[country.toLowerCase()] || country.toLowerCase();
  return `https://flagcdn.com/w${width}/${code}.png`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
