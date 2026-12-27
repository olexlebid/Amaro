// Prefixes a root-absolute internal path ("/blog") with Astro's `base`, so links and /public
// files also work when the site lives in a subfolder (GitHub Pages preview: /Amaro/).
// "#", "tel:", "mailto:" and external URLs are returned unchanged.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function withBase(path: string): string {
  return path.startsWith("/") && !path.startsWith("//") ? `${BASE}${path}` : path;
}
