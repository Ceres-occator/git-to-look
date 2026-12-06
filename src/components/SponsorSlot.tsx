export interface SponsorSlotProps {
  checkoutUrl: string;
  class?: string;
}

/** The single labeled sponsor placement in the directory grid. */
export default function SponsorSlot({ checkoutUrl, class: className = "" }: SponsorSlotProps) {
  return (
    <aside
      class={`rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${className}`}
    >
      <p class="text-sm text-neutral-700 dark:text-neutral-300">
        <span class="mr-2 rounded-md border border-neutral-300 dark:border-neutral-700 px-1.5 py-0.5 text-xs text-neutral-600 dark:text-neutral-400">
          Sponsor slot
        </span>
        Put your developer tool in front of people choosing what to self-host
      </p>
      <a
        href={checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="shrink-0 inline-flex h-8 items-center justify-center rounded-lg border border-neutral-300 dark:border-neutral-700 px-3 text-xs font-medium text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
      >
        Sponsor this directory
      </a>
    </aside>
  );
}
