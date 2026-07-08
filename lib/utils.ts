import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Standard shadcn/ui className merge helper.
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
