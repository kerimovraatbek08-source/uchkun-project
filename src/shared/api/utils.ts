import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { BASE_URL } from "@/shared/constants/baseUrl";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAssetUrl(path: string | null | undefined): string | null {
  if (!path) return null;

  try {
    return new URL(path, `${BASE_URL.replace(/\/+$/, "")}/`).toString();
  } catch {
    return path;
  }
}
