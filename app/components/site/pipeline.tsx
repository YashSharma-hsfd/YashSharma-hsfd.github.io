import { ArrowRight } from "lucide-react"
import { cn } from "~/lib/utils"

export type Stage = {
  label: string
  detail: string
  /** A measured quantity for this stage, set in mono. */
  figure?: string
}

/**
 * A processing pipeline read left to right: one ruled cell per stage, joined by
 * arrows. Wraps to a vertical list on narrow screens. Used where the sequence
 * itself is the information, which is the one case section numbering earns.
 */
export function Pipeline({ stages, className }: { stages: Stage[]; className?: string }) {
  return (
    <ol className={cn("m-0 flex list-none flex-col gap-2 p-0 md:flex-row md:items-stretch md:gap-0", className)}>
      {stages.map((s, i) => (
        <li key={s.label} className="flex min-w-0 flex-1 items-stretch">
          <div className="flex min-w-0 flex-1 flex-col rounded-sm border bg-card px-3.5 py-3">
            <span className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
              {String(i + 1).padStart(2, "0")} · {s.label}
            </span>
            <span className="mt-1 text-[13px] leading-snug text-foreground">{s.detail}</span>
            {s.figure && <span className="mt-2 font-mono tnum text-xs text-muted-foreground">{s.figure}</span>}
          </div>
          {i < stages.length - 1 && (
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="hidden size-4 shrink-0 self-center text-muted-foreground md:mx-1.5 md:block"
            />
          )}
        </li>
      ))}
    </ol>
  )
}
