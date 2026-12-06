import type { CatalogTool } from "../types/catalog";
import {
  formatRam,
  formatStars,
  getHealthDotClass,
  getHealthStatusLabel,
} from "../lib/format";

export interface ToolCardProps {
  tool: CatalogTool;
  paidToolNames?: Record<string, string>;
}

/**
 * Directory card. Rendered statically from Astro pages and live inside the
 * SearchAndFilter island, so both stay identical.
 */
export default function ToolCard({ tool, paidToolNames = {} }: ToolCardProps) {
  const { health_score, health_status, stars } = tool.auto_synced;
  const replaces = tool.replaces
    .slice(0, 2)
    .map((r) => paidToolNames[r] ?? r)
    .join(", ");

  return (
    <article class="relative flex flex-col rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-5 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors">
      <div class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <div class="flex items-center gap-2">
            <h3 class="text-base font-medium text-neutral-950 dark:text-neutral-50 truncate">
              <a
                href={`/tool/${tool.slug}`}
                class="hover:underline after:absolute after:inset-0 after:rounded-xl"
              >
                {tool.name}
              </a>
            </h3>
            {tool.is_featured && (
              <span class="shrink-0 rounded-md border border-neutral-300 dark:border-neutral-700 px-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                Featured
              </span>
            )}
          </div>
          <p class="mt-1 text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
            {tool.repo}
          </p>
        </div>

        <span
          class="shrink-0 inline-flex items-center gap-1.5 pt-1 text-xs text-neutral-600 dark:text-neutral-400"
          title={`Health Score ${health_score}/100`}
        >
          <span
            class={`h-2 w-2 rounded-full ${getHealthDotClass(health_status)}`}
            aria-hidden="true"
          />
          <span class="font-mono text-neutral-900 dark:text-neutral-100">
            {health_score}
          </span>
          {getHealthStatusLabel(health_status)}
        </span>
      </div>

      <p class="mt-3 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
        {tool.tagline}
      </p>

      <div class="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-700 dark:text-neutral-300">
        {tool.has_docker_compose && (
          <span
            class="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 px-2 py-1"
            title="Has a docker-compose.yml you can copy"
          >
            <span class="text-prompt dark:text-prompt-dark" aria-hidden="true">
              &gt;_
            </span>
            compose
          </span>
        )}
        <span
          class="rounded-md border border-neutral-200 dark:border-neutral-800 px-2 py-1"
          title="Estimated idle RAM"
        >
          ~{formatRam(tool.min_ram_mb)} RAM
        </span>
      </div>

      <p class="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
        <span class="font-mono text-neutral-800 dark:text-neutral-200">
          {tool.license}
        </span>{" "}
        · {tool.license_type}
      </p>

      <div class="mt-auto pt-4">
        <div class="pt-3 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <p class="truncate">
            Replaces{" "}
            <span class="text-neutral-700 dark:text-neutral-300">{replaces}</span>
          </p>
          <span class="shrink-0 font-mono">{formatStars(stars)} stars</span>
        </div>
      </div>
    </article>
  );
}
