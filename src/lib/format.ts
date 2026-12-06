import type { HealthStatus, LicenseType } from "../types/catalog.ts";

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

export function getHealthBadgeClasses(status: HealthStatus): string {
  switch (status) {
    case "thriving":
      return "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70";
    case "active":
      return "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70";
    case "stale":
      return "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70";
    case "archived":
      return "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70";
  }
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

export function getLicenseBadgeClasses(licenseType: LicenseType): string {
  if (licenseType === "copyleft") {
    return "bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800/70";
  }
  return "bg-neutral-100 text-neutral-800 border-neutral-200 dark:bg-neutral-900 dark:text-neutral-200 dark:border-neutral-800";
}
