import type { SiteData } from "./types";

/** Basit yapı kontrolü — tam şema için ileride zod eklenebilir */
export function isSiteData(value: unknown): value is SiteData {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.meta === "object" &&
    typeof v.hero === "object" &&
    typeof v.projects === "object" &&
    Array.isArray((v.projects as { items?: unknown }).items) &&
    typeof v.skills === "object" &&
    typeof v.experience === "object" &&
    typeof v.contact === "object" &&
    typeof v.footer === "object"
  );
}
