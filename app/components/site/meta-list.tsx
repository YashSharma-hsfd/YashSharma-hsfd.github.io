import { cn } from "~/lib/utils"

export type MetaItem = { label: string; value: React.ReactNode; mono?: boolean }

/**
 * Key/value facts as a ruled grid. Values that are measurements set `mono`.
 * Flex-wrap rather than grid so a short last row stretches to the edge instead
 * of leaving an empty cell.
 */
export function MetaList({ items, className }: { items: MetaItem[]; className?: string }) {
  return (
    <dl
      className={cn(
        "m-0 flex flex-wrap overflow-hidden rounded-sm border-t border-l bg-card",
        className,
      )}
    >
      {items.map((it) => (
        <div
          key={it.label}
          className="min-w-[50%] flex-1 basis-44 border-b border-r px-3.5 py-3 md:min-w-[11rem]"
        >
          <dt className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
            {it.label}
          </dt>
          <dd className={cn("m-0 mt-1 text-sm leading-snug", it.mono && "font-mono tnum")}>
            {it.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
