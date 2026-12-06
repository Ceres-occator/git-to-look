export const SITE_CONFIG = {
  name: "Git to Look",
  slug: "git-to-look",
  tagline: "Lightweight open-source alternatives you can actually run.",
  description:
    "Curated directory of low-resource, actively maintained open-source alternatives to paid SaaS tools—ranked by idle RAM, Docker readiness, license clarity, and GitHub health.",
  url: "https://git-to-look.git-to-look.workers.dev",
  githubRepo: "Ceres-occator/git-to-look",
  affiliates: {
    railwayReferralCode: "Scjm-R",
    digitalOceanRefUrl: "https://m.do.co/c/47e04736df13",
  },
  polar: {
    featuredListingCheckoutUrl: "https://buy.polar.sh/polar_cl_Q9aYpDjDjEwG9JQSDlO6esmjwnduy0id0TO8z2IH5AB",
    monthlySponsorCheckoutUrl: "https://buy.polar.sh/polar_cl_Tj1P8mEWEGsxfC2CQwx32RykhYdRvshdbBheE1evJMn",
  },
} as const;

export function getRailwayDeployUrl(templateSlug: string): string {
  const code = encodeURIComponent(SITE_CONFIG.affiliates.railwayReferralCode);
  return `https://railway.com/template/${encodeURIComponent(templateSlug)}?referralCode=${code}`;
}

export function getIssueSubmissionUrl(): string {
  return `https://github.com/${SITE_CONFIG.githubRepo}/issues/new?template=submit-tool.yml`;
}

export function getGithubRepoUrl(): string {
  return `https://github.com/${SITE_CONFIG.githubRepo}`;
}
