import type { HealthBreakdownScores, HealthStatus } from "../types/catalog.ts";

export interface HealthComputationInput {
  is_archived: boolean;
  last_commit_days_ago: number;
  latest_release_days_ago: number | null;
  closed_issues_90d: number;
  opened_issues_90d: number;
  stars: number;
}

export interface HealthComputationResult {
  health_score: number;
  health_status: HealthStatus;
  breakdown: HealthBreakdownScores;
}

function computeCommitScore(lastCommitDaysAgo: number): number {
  if (lastCommitDaysAgo <= 14) return 100;
  if (lastCommitDaysAgo <= 30) return 85;
  if (lastCommitDaysAgo <= 90) return 65;
  if (lastCommitDaysAgo <= 180) return 35;
  if (lastCommitDaysAgo <= 365) return 15;
  return 0;
}

function computeReleaseScore(
  latestReleaseDaysAgo: number | null,
  lastCommitDaysAgo: number
): number {
  if (latestReleaseDaysAgo !== null) {
    if (latestReleaseDaysAgo <= 60) return 100;
    if (latestReleaseDaysAgo <= 180) return 75;
    if (latestReleaseDaysAgo <= 365) return 40;
  }
  return lastCommitDaysAgo <= 30 ? 50 : 20;
}

function computeIssueScore(
  closedIssues90d: number,
  openedIssues90d: number
): number {
  const denom = closedIssues90d + openedIssues90d;
  if (denom === 0) return 70;
  const ratio = closedIssues90d / denom;
  return Math.min(100, Math.round(ratio * 115));
}

function computeTractionScore(stars: number): number {
  const clamped = Math.max(10, stars);
  return Math.min(100, Math.round((Math.log10(clamped) / 4.5) * 100));
}

export function getHealthStatus(
  healthScore: number,
  isArchived: boolean
): HealthStatus {
  if (isArchived || healthScore === 0) return "archived";
  if (healthScore >= 80) return "thriving";
  if (healthScore >= 55) return "active";
  return "stale";
}

export function computeHealthMetrics(
  input: HealthComputationInput
): HealthComputationResult {
  const commit_score = computeCommitScore(input.last_commit_days_ago);
  const release_score = computeReleaseScore(
    input.latest_release_days_ago,
    input.last_commit_days_ago
  );
  const issue_score = computeIssueScore(
    input.closed_issues_90d,
    input.opened_issues_90d
  );
  const traction_score = computeTractionScore(input.stars);

  if (input.is_archived) {
    return {
      health_score: 0,
      health_status: "archived",
      breakdown: {
        commit_score: 0,
        release_score: 0,
        issue_score: 0,
        traction_score,
      },
    };
  }

  const health_score = Math.round(
    0.4 * commit_score +
      0.25 * release_score +
      0.2 * issue_score +
      0.15 * traction_score
  );

  return {
    health_score,
    health_status: getHealthStatus(health_score, false),
    breakdown: {
      commit_score,
      release_score,
      issue_score,
      traction_score,
    },
  };
}
