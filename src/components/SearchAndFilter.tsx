import { useEffect, useMemo, useState } from "preact/hooks";
import MiniSearch from "minisearch";
import type { CatalogTool } from "../types/catalog";
import {
  formatRam,
  formatStars,
  getHealthBadgeClasses,
  getLicenseBadgeClasses,
} from "../lib/format";

export interface SearchAndFilterProps {
  tools: CatalogTool[];
  paidToolNames: Record<string, string>;
  sponsorCheckoutUrl: string;
}

type SortOption = "health" | "ram" | "stars" | "updated";
type LicenseFilter = "all" | "permissive" | "copyleft";

const RAM_OPTIONS = [
  { label: "All", value: "all" },
  { label: "≤ 128 MB", value: "128" },
  { label: "≤ 256 MB", value: "256" },
  { label: "≤ 512 MB", value: "512" },
  { label: "≤ 1 GB", value: "1024" },
];

export default function SearchAndFilter({
  tools,
  paidToolNames,
  sponsorCheckoutUrl,
}: SearchAndFilterProps) {
  const [query, setQuery] = useState("");
  const [ramFilter, setRamFilter] = useState("all");
  const [licenseFilter, setLicenseFilter] = useState<LicenseFilter>("all");
  const [dockerOnly, setDockerOnly] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("health");
  const [includeArchived, setIncludeArchived] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searchIndex, setSearchIndex] = useState<MiniSearch | null>(null);
  const [indexLoading, setIndexLoading] = useState(true);
  const [hydratedFromUrl, setHydratedFromUrl] = useState(false);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(tools.map((t) => t.category))).sort();
    return ["all", ...unique];
  }, [tools]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const ram = params.get("ram");
    const license = params.get("license");
    const docker = params.get("docker");
    const category = params.get("category");
    const sort = params.get("sort");
    const archived = params.get("archived");

    if (q) setQuery(q);
    if (ram && ["128", "256", "512", "1024"].includes(ram)) setRamFilter(ram);
    if (license === "permissive" || license === "copyleft") {
      setLicenseFilter(license);
    }
    if (docker === "true") setDockerOnly(true);
    if (category) setCategoryFilter(category);
    if (sort && ["health", "ram", "stars", "updated"].includes(sort)) {
      setSortBy(sort as SortOption);
    }
    if (archived === "true") setIncludeArchived(true);
    setHydratedFromUrl(true);
  }, []);

  useEffect(() => {
    if (!hydratedFromUrl) return;
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (ramFilter !== "all") params.set("ram", ramFilter);
    if (licenseFilter !== "all") params.set("license", licenseFilter);
    if (dockerOnly) params.set("docker", "true");
    if (categoryFilter !== "all") params.set("category", categoryFilter);
    if (sortBy !== "health") params.set("sort", sortBy);
    if (includeArchived) params.set("archived", "true");

    const qs = params.toString();
    const nextUrl = qs
      ? `${window.location.pathname}?${qs}`
      : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, [
    hydratedFromUrl,
    query,
    ramFilter,
    licenseFilter,
    dockerOnly,
    categoryFilter,
    sortBy,
    includeArchived,
  ]);

  useEffect(() => {
    let cancelled = false;
    fetch("/search-index.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load search index");
        return res.text();
      })
      .then((jsonText) => {
        if (cancelled) return;
        const loaded = MiniSearch.loadJSON(jsonText, {
          idField: "slug",
          fields: ["name", "tagline", "replacesText", "category", "license"],
          storeFields: ["slug"],
          searchOptions: {
            boost: { name: 3, replacesText: 2, category: 1.5 },
            fuzzy: 0.2,
            prefix: true,
          },
        });
        setSearchIndex(loaded);
      })
      .catch(() => {
        // Fallback substring matching remains active
      })
      .finally(() => {
        if (!cancelled) setIndexLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredTools = useMemo(() => {
    const trimmedQuery = query.trim();
    let matchedSlugs: Set<string> | null = null;
    const scoreOrder = new Map<string, number>();

    if (trimmedQuery.length > 0) {
      if (searchIndex) {
        const hits = searchIndex.search(trimmedQuery);
        matchedSlugs = new Set<string>();
        hits.forEach((hit, idx) => {
          const slug = String(hit.id);
          matchedSlugs!.add(slug);
          scoreOrder.set(slug, idx);
        });
      } else {
        const qLower = trimmedQuery.toLowerCase();
        matchedSlugs = new Set<string>();
        for (const t of tools) {
          const hay = [
            t.name,
            t.tagline,
            t.category,
            t.license,
            ...t.replaces,
            ...t.replaces.map((r) => paidToolNames[r] ?? r),
          ]
            .join(" ")
            .toLowerCase();
          if (hay.includes(qLower)) {
            matchedSlugs.add(t.slug);
          }
        }
      }
    }

    const maxRam = ramFilter === "all" ? Infinity : Number(ramFilter);

    const list = tools.filter((t) => {
      if (!includeArchived && t.auto_synced.is_archived) return false;
      if (matchedSlugs && !matchedSlugs.has(t.slug)) return false;
      if (t.min_ram_mb > maxRam) return false;
      if (licenseFilter !== "all" && t.license_type !== licenseFilter) {
        return false;
      }
      if (dockerOnly && !t.has_docker_compose) return false;
      if (categoryFilter !== "all" && t.category !== categoryFilter) {
        return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;

      if (trimmedQuery && sortBy === "health" && scoreOrder.size > 0) {
        const rankA = scoreOrder.get(a.slug) ?? 9999;
        const rankB = scoreOrder.get(b.slug) ?? 9999;
        if (rankA !== rankB) return rankA - rankB;
      }

      switch (sortBy) {
        case "ram":
          return a.min_ram_mb - b.min_ram_mb;
        case "stars":
          return b.auto_synced.stars - a.auto_synced.stars;
        case "updated":
          return (
            a.auto_synced.last_commit_days_ago -
            b.auto_synced.last_commit_days_ago
          );
        case "health":
        default:
          if (b.auto_synced.health_score !== a.auto_synced.health_score) {
            return b.auto_synced.health_score - a.auto_synced.health_score;
          }
          return a.min_ram_mb - b.min_ram_mb;
      }
    });

    return list;
  }, [
    tools,
    paidToolNames,
    query,
    searchIndex,
    ramFilter,
    licenseFilter,
    dockerOnly,
    categoryFilter,
    sortBy,
    includeArchived,
  ]);

  const activeFilterCount =
    (ramFilter !== "all" ? 1 : 0) +
    (licenseFilter !== "all" ? 1 : 0) +
    (dockerOnly ? 1 : 0) +
    (categoryFilter !== "all" ? 1 : 0) +
    (includeArchived ? 1 : 0);

  const resetFilters = () => {
    setQuery("");
    setRamFilter("all");
    setLicenseFilter("all");
    setDockerOnly(false);
    setCategoryFilter("all");
    setSortBy("health");
    setIncludeArchived(false);
  };

  return (
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="relative flex-1">
          <label for="directory-search" class="sr-only">
            Search open-source alternatives
          </label>
          <input
            id="directory-search"
            type="search"
            value={query}
            onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
            placeholder="Search tools, SaaS to replace (e.g., Notion, Google Analytics), or license..."
            class="w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-4 py-2.5 text-sm text-neutral-950 dark:text-neutral-50 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:border-neutral-900 dark:focus:border-neutral-200 focus:outline-none"
          />
          {indexLoading && (
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] font-mono text-neutral-400">
              indexing...
            </span>
          )}
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            class="sm:hidden inline-flex items-center gap-2 rounded-lg border border-neutral-300 dark:border-neutral-700 px-3.5 py-2.5 text-xs font-medium text-neutral-800 dark:text-neutral-200"
          >
            Filters
            {activeFilterCount > 0 && (
              <span class="rounded-full bg-neutral-900 dark:bg-neutral-100 px-1.5 py-0.5 text-[10px] text-white dark:text-neutral-950">
                {activeFilterCount}
              </span>
            )}
          </button>

          <label for="sort-select" class="sr-only">
            Sort tools
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) =>
              setSortBy((e.target as HTMLSelectElement).value as SortOption)
            }
            class="rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 py-2.5 text-xs font-medium text-neutral-900 dark:text-neutral-100 focus:outline-none cursor-pointer"
          >
            <option value="health">Sort: Health Score</option>
            <option value="ram">Sort: Lowest RAM</option>
            <option value="stars">Sort: Most Stars</option>
            <option value="updated">Sort: Recently Updated</option>
          </select>
        </div>
      </div>

      <div
        class={`${
          mobileFiltersOpen ? "block" : "hidden"
        } sm:block rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 p-4 space-y-4`}
      >
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">
              Max RAM:
            </span>
            {RAM_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setRamFilter(opt.value)}
                class={`rounded-md border px-2.5 py-1 text-xs font-mono transition-colors cursor-pointer ${
                  ramFilter === opt.value
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                    : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <span class="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">
              License:
            </span>
            {(
              [
                { label: "All", value: "all" },
                { label: "Permissive (MIT/Apache/BSD)", value: "permissive" },
                { label: "Copyleft (AGPL/GPL)", value: "copyleft" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setLicenseFilter(opt.value)}
                class={`rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer ${
                  licenseFilter === opt.value
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                    : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <label class="inline-flex items-center gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dockerOnly}
              onChange={(e) =>
                setDockerOnly((e.target as HTMLInputElement).checked)
              }
              class="h-3.5 w-3.5 rounded border-neutral-300 dark:border-neutral-700 accent-neutral-900 dark:accent-neutral-100"
            />
            Docker Ready Only
          </label>

          <label class="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={includeArchived}
              onChange={(e) =>
                setIncludeArchived((e.target as HTMLInputElement).checked)
              }
              class="h-3.5 w-3.5 rounded border-neutral-300 dark:border-neutral-700 accent-neutral-900 dark:accent-neutral-100"
            />
            Include archived
          </label>
        </div>

        <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-neutral-200/80 dark:border-neutral-800">
          <span class="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">
            Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              class={`rounded-full border px-2.5 py-0.5 text-xs transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                  : "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 hover:border-neutral-400 dark:hover:border-neutral-600"
              }`}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      </div>

      <aside class="rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/70 dark:bg-neutral-900/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-start sm:items-center gap-3">
          <span class="shrink-0 rounded border border-neutral-300 dark:border-neutral-700 px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            Sponsored
          </span>
          <p class="text-sm text-neutral-700 dark:text-neutral-300">
            Put your developer tool or homelab infrastructure in front of self-hosters—keep Git to Look 100% ad-free.
          </p>
        </div>
        <a
          href={sponsorCheckoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          class="shrink-0 inline-flex items-center justify-center rounded-md border border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 px-3 py-1.5 text-xs font-medium text-white dark:text-neutral-950 hover:opacity-90 transition-opacity"
        >
          Sponsor this directory
        </a>
      </aside>

      <div class="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <span>
          Showing <strong class="text-neutral-900 dark:text-neutral-100">{filteredTools.length}</strong>{" "}
          {filteredTools.length === 1 ? "tool" : "tools"}
        </span>
        {(activeFilterCount > 0 || query.trim() !== "") && (
          <button
            type="button"
            onClick={resetFilters}
            class="underline hover:text-neutral-900 dark:hover:text-neutral-100 cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {filteredTools.length === 0 ? (
        <div class="rounded-lg border border-neutral-200 dark:border-neutral-800 p-10 text-center">
          <p class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
            No matching open-source tools found.
          </p>
          <p class="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
            Try raising the RAM limit or clearing your search query.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            class="mt-4 inline-flex items-center rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-xs font-medium text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 cursor-pointer"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool) => {
            const healthClasses = getHealthBadgeClasses(
              tool.auto_synced.health_status
            );
            const licenseClasses = getLicenseBadgeClasses(tool.license_type);
            return (
              <article
                key={tool.slug}
                class="group flex flex-col justify-between rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-5 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors"
              >
                <div>
                  <div class="flex items-start justify-between gap-3">
                    <div class="min-w-0">
                      <div class="flex items-center gap-2 flex-wrap">
                        <h3 class="text-base font-semibold text-neutral-950 dark:text-neutral-50 truncate">
                          <a
                            href={`/tool/${tool.slug}`}
                            class="hover:underline focus:outline-none"
                          >
                            {tool.name}
                          </a>
                        </h3>
                        {tool.is_featured && (
                          <span class="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300">
                            Featured
                          </span>
                        )}
                      </div>
                      <p class="mt-0.5 text-xs font-mono text-neutral-500 dark:text-neutral-400 truncate">
                        {tool.repo}
                      </p>
                    </div>

                    <span
                      class={`shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${healthClasses}`}
                      title={`Health Score: ${tool.auto_synced.health_score}/100`}
                    >
                      <span>{tool.auto_synced.health_score}</span>
                      <span class="text-[10px] opacity-80 capitalize">
                        {tool.auto_synced.health_status}
                      </span>
                    </span>
                  </div>

                  <p class="mt-3 text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {tool.tagline}
                  </p>

                  <div class="mt-4 flex flex-wrap items-center gap-1.5">
                    <span class="inline-flex items-center rounded border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-2 py-0.5 text-xs font-mono text-neutral-800 dark:text-neutral-200">
                      {formatRam(tool.min_ram_mb)} RAM
                    </span>
                    <span
                      class={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${licenseClasses}`}
                    >
                      {tool.license}
                    </span>
                    {tool.has_docker_compose && (
                      <span class="inline-flex items-center rounded border border-neutral-200 dark:border-neutral-800 px-2 py-0.5 text-xs text-neutral-700 dark:text-neutral-300">
                        Docker
                      </span>
                    )}
                  </div>
                </div>

                <div class="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <div class="truncate">
                    <span class="text-neutral-400 dark:text-neutral-500">
                      Replaces:
                    </span>{" "}
                    {tool.replaces
                      .slice(0, 2)
                      .map((r) => paidToolNames[r] ?? r)
                      .join(", ")}
                  </div>
                  <span class="shrink-0 font-mono text-neutral-700 dark:text-neutral-300">
                    ★ {formatStars(tool.auto_synced.stars)}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
