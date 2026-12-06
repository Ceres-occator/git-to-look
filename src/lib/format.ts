import type { HealthStatus } from "../types/catalog.ts";

export function formatRam(ramMb: number): string {
  if (ramMb >= 1024 && ramMb % 1024 === 0) {
    return `${ramMb / 1024} GB`;
  }
  return `${ramMb} MB`;
}

export function formatStars(stars: number): string {
  if (stars >= 1000) {
    const k = stars / 1000;
    return `${k >= 10 ? Math.round(k) : k.toFixed(1)}k`;
  }
  return String(stars);
}

export function formatDaysAgo(days: number | null): string {
  if (days === null) return "No releases";
  if (days === 0) return "Today";
  if (days === 1) return "1d ago";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}

/** Background class for the small status dot shown beside a Health Score. */
export function getHealthDotClass(status: HealthStatus): string {
  switch (status) {
    case "thriving":
      return "bg-emerald-500";
    case "active":
      return "bg-sky-500";
    case "stale":
      return "bg-amber-500";
    case "archived":
      return "bg-rose-500";
  }
}

/**
 * Cheapest DigitalOcean droplet that fits a tool's estimated idle RAM
 * plus ~256 MB of OS and Docker overhead. Null when it needs more than 2 GB.
 */
export function getDropletTier(
  ramMb: number
): { price: string; size: string } | null {
  const needed = ramMb + 256;
  if (needed <= 512) return { price: "$4/mo", size: "512 MB" };
  if (needed <= 1024) return { price: "$6/mo", size: "1 GB" };
  if (needed <= 2048) return { price: "$12/mo", size: "2 GB" };
  return null;
}

export function getHealthStatusLabel(status: HealthStatus): string {
  switch (status) {
    case "thriving":
      return "Thriving";
    case "active":
      return "Active";
    case "stale":
      return "Stale";
    case "archived":
      return "Archived";
  }
}
