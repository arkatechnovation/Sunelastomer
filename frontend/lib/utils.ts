import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(...inputs));
}

const STATIC_MEDIA_PREFIXES = [
  "/banners/",
  "/category-img/",
  "/homepage-img/",
  "/about-us/",
  "/bg-theme/",
  "/cerification/",
  "/manufacturing/",
  "/quality/",
];

/** Maps built-in static raster paths (including legacy MongoDB .png/.jpg paths) to optimized .webp assets. */
export function resolveMediaSrc(src: string): string {
  if (!src) return src;
  if (src === "/sunelastomer.png" || src === "/sun-elastomer-logo.png") {
    return src.replace(/\.png$/i, ".webp");
  }
  const isBuiltIn = STATIC_MEDIA_PREFIXES.some((prefix) => src.startsWith(prefix));
  if (!isBuiltIn) return src;
  // Preserve admin-uploaded timestamped banner filenames (e.g. /banners/desktop/1712345678-name.png)
  if (/\/\d{10,}-/.test(src)) return src;
  return src.replace(/\.(png|jpe?g)$/i, ".webp");
}

export function getBannerSrc(src: string, device: "desktop" | "mobile") {
  if (!src || !src.startsWith("/banners/")) return resolveMediaSrc(src);

  const cleanSrc = src
    .replace("/banners/desktop/", "/banners/")
    .replace("/banners/mobile/", "/banners/");

  return resolveMediaSrc(cleanSrc.replace("/banners/", `/banners/${device}/`));
}
