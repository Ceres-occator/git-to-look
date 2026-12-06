import { Fragment } from "preact";
import { useEffect, useMemo, useState } from "preact/hooks";
import MiniSearch from "minisearch";
import type { CatalogTool } from "../types/catalog";
import ToolCard from "./ToolCard";
import SponsorSlot from "./SponsorSlot";

/** The sponsor slot sits after this many results, so tools come first. */
const SPONSOR_AFTER = 3;

const chipBase =
  "h-7 rounded-md border px-2.5 text-xs transition-colors cursor-pointer";
const chipOn =
  "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950";
const chipOff =
  "border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:border-neutral-400 dark:hover:border-neutral-600";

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
            placeholder="Search tools or the SaaS they replace"
            class="h-11 w-full rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 pl-4 pr-20 text-sm text-neutral-950 dark:text-neutral-50 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:border-neutral-900 dark:focus:border-neutral-200 focus:outline-none"
          />
          {indexLoading && (
            <span class="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-500 dark:text-neutral-400">
              Loading
            </span>
          )}
        </div>

        <div class="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            aria-expanded={mobileFiltersOpen}
            class="sm:hidden inline-flex h-11 items-center gap-2 rounded-lg border border-neutral-300 dark:border-neutral-700 px-4 text-xs font-medium text-neutral-800 dark:text-neutral-200"
          >
            Filters
            {activeFilterCount > 0 && (
              <span class="font-mono text-neutral-500 dark:text-neutral-400">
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
            class="h-11 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 px-3 text-xs font-medium text-neutral-900 dark:text-neutral-100 cursor-pointer"
          >
            <option value="health">Sort by health</option>
            <option value="ram">Sort by lowest RAM</option>
            <option value="stars">Sort by stars</option>
            <option value="updated">Sort by last commit</option>
          </select>
        </div>
      </div>

      <div
        class={`${
          mobileFiltersOpen ? "block" : "hidden"
        } sm:block rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/40 p-4 space-y-4`}
      >
        <div class="flex flex-wrap items-center gap-x-8 gap-y-4">
          <div
            class="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Maximum estimated idle RAM"
          >
            <span class="w-16 sm:w-auto text-xs text-neutral-500 dark:text-neutral-400">
              Max RAM
            </span>
            {RAM_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={ramFilter === opt.value}
                onClick={() => setRamFilter(opt.value)}
                class={`${chipBase} font-mono ${
                  ramFilter === opt.value ? chipOn : chipOff
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            class="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="License type"
          >
            <span class="w-16 sm:w-auto text-xs text-neutral-500 dark:text-neutral-400">
              License
            </span>
            {(
              [
                { label: "All", value: "all", title: "Any license" },
                {
                  label: "Permissive",
                  value: "permissive",
                  title: "MIT, Apache-2.0, BSD and similar",
                },
                {
                  label: "Copyleft",
                  value: "copyleft",
                  title: "GPL, AGPL and similar",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                title={opt.title}
                aria-pressed={licenseFilter === opt.value}
                onClick={() => setLicenseFilter(opt.value)}
                class={`${chipBase} ${
                  licenseFilter === opt.value ? chipOn : chipOff
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <label class="inline-flex items-center gap-2 text-xs text-neutral-800 dark:text-neutral-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dockerOnly}
                onChange={(e) =>
                  setDockerOnly((e.target as HTMLInputElement).checked)
                }
                class="h-4 w-4 rounded border-neutral-300 dark:border-neutral-700 accent-prompt dark:accent-prompt-dark"
              />
              Has docker-compose
            </label>

            <label class="inline-flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeArchived}
                onChange={(e) =>
                  setIncludeArchived((e.target as HTMLInputElement).checked)
                }
                class="h-4 w-4 rounded border-neutral-300 dark:border-neutral-700 accent-neutral-900 dark:accent-neutral-100"
              />
              Include archived
            </label>
          </div>
        </div>

        <div
          class="flex flex-wrap items-center gap-2 pt-4 border-t border-neutral-200 dark:border-neutral-800"
          role="group"
          aria-label="Category"
        >
          <span class="w-16 sm:w-auto text-xs text-neutral-500 dark:text-neutral-400">
            Category
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={categoryFilter === cat}
              onClick={() => setCategoryFilter(cat)}
              class={`${chipBase} ${categoryFilter === cat ? chipOn : chipOff}`}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      </div>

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
        <div class="space-y-6">
          <div class="rounded-xl border border-neutral-200 dark:border-neutral-800 px-6 py-12 text-center">
            <p class="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              No tools match these filters
            </p>
            <p class="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              Try a higher RAM limit or a shorter search
            </p>
            <button
              type="button"
              onClick={resetFilters}
              class="mt-4 inline-flex h-8 items-center rounded-lg border border-neutral-300 dark:border-neutral-700 px-3 text-xs font-medium text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
          <SponsorSlot checkoutUrl={sponsorCheckoutUrl} />
        </div>
      ) : (
        <div class="grid grid-flow-row-dense grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool, idx) => (
            <Fragment key={tool.slug}>
              <ToolCard tool={tool} paidToolNames={paidToolNames} />
              {idx === Math.min(SPONSOR_AFTER, filteredTools.length) - 1 && (
                <SponsorSlot
                  checkoutUrl={sponsorCheckoutUrl}
                  class="col-span-full"
                />
              )}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
