import { z } from "zod";

export const LicenseTypeSchema = z.enum(["permissive", "copyleft"]);
export type LicenseType = z.infer<typeof LicenseTypeSchema>;

export const HealthStatusSchema = z.enum([
  "thriving",
  "active",
  "stale",
  "archived",
]);
export type HealthStatus = z.infer<typeof HealthStatusSchema>;

export const CuratedToolBaseSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  name: z.string().min(1),
  tagline: z.string().min(10).max(200),
  repo: z
    .string()
    .regex(/^[^/\s]+\/[^/\s]+$/, "Repo must be in owner/name format"),
  website: z.string().url(),
  replaces: z.array(z.string().min(1)).min(1),
  category: z.string().min(1),
  license: z.string().min(1),
  license_type: LicenseTypeSchema,
  min_ram_mb: z.number().int().positive(),
  ram_notes: z.string().min(1),
  has_docker_compose: z.boolean(),
  docker_compose_snippet: z.string().nullable().optional(),
  free_tier_deploy: z.array(z.string().min(1)),
  railway_template_slug: z.string().min(1).nullable().optional(),
  is_featured: z.boolean(),
  verified_at: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "verified_at must be YYYY-MM-DD"),
});

export const CuratedToolSchema = CuratedToolBaseSchema.refine(
  (tool) =>
    !tool.has_docker_compose ||
    (typeof tool.docker_compose_snippet === "string" &&
      tool.docker_compose_snippet.trim().length > 0),
  {
    message:
      "docker_compose_snippet must be non-empty when has_docker_compose is true",
    path: ["docker_compose_snippet"],
  }
);
export type CuratedTool = z.infer<typeof CuratedToolSchema>;

export const HealthBreakdownScoresSchema = z.object({
  commit_score: z.number().min(0).max(100),
  release_score: z.number().min(0).max(100),
  issue_score: z.number().min(0).max(100),
  traction_score: z.number().min(0).max(100),
});
export type HealthBreakdownScores = z.infer<typeof HealthBreakdownScoresSchema>;

export const AutoSyncedMetricsSchema = z.object({
  stars: z.number().int().nonnegative(),
  forks: z.number().int().nonnegative(),
  open_issues: z.number().int().nonnegative(),
  closed_issues_90d: z.number().int().nonnegative(),
  opened_issues_90d: z.number().int().nonnegative(),
  last_commit_date: z.string().min(1),
  last_commit_days_ago: z.number().int().nonnegative(),
  latest_release_tag: z.string().nullable(),
  latest_release_days_ago: z.number().int().nonnegative().nullable(),
  is_archived: z.boolean(),
  default_branch: z.string().min(1),
  primary_language: z.string().nullable(),
  health_score: z.number().int().min(0).max(100),
  health_status: HealthStatusSchema,
  synced_at: z.string().min(1),
});
export type AutoSyncedMetrics = z.infer<typeof AutoSyncedMetricsSchema>;

export const CatalogToolSchema = CuratedToolBaseSchema.extend({
  auto_synced: AutoSyncedMetricsSchema,
});
export type CatalogTool = z.infer<typeof CatalogToolSchema>;

export const PaidToolSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase alphanumeric with hyphens"),
  name: z.string().min(1),
  category: z.string().min(1),
  typical_pain_point: z.string().min(1),
  meta_description: z.string().min(1),
});
export type PaidTool = z.infer<typeof PaidToolSchema>;
