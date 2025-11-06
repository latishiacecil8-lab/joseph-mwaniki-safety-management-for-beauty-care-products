import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";


export function formatDate(date: string | Date | null | undefined): string {
  if (!date) return "Invalid date";

  const parsed = date instanceof Date ? date : new Date(date);

  if (isNaN(parsed.getTime())) {
  if (process.env.NODE_ENV === "development") {
    console.error("Invalid date passed to formatDate:", date);
  }
  return "Invalid date";
}

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(parsed);
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}