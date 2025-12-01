/**
 * FRONTEND UTILITY - Class Name Merger
 * 
 * Utility function to merge Tailwind CSS classes with proper precedence.
 * Used throughout the frontend for conditional and dynamic styling.
 * 
 * Usage example:
 * <div className={cn("bg-blue-500", isActive && "bg-red-500")} />
 */

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
