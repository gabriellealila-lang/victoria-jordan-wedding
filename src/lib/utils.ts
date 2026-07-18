import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combine des classes Tailwind en évitant les conflits.
 * Utilisé par tous les composants du site.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
