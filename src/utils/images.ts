import type { ImageMetadata } from "astro";

const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/**/*.{jpg,jpeg,png,webp}",
  { eager: true },
);

const byRelativePath = new Map<string, ImageMetadata>();
for (const [key, mod] of Object.entries(modules)) {
  const rel = key.replace(/^\.\.\/assets\//, "");
  byRelativePath.set(rel, mod.default);
}

export function getSiteImage(path: string): ImageMetadata {
  const normalized = path.replace(/^\/+/, "");
  const img = byRelativePath.get(normalized);
  if (!img) {
    throw new Error(`Missing site image asset: ${path}`);
  }
  return img;
}
