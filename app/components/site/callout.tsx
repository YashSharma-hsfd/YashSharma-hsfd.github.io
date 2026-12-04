import { cn } from "~/lib/utils"

type Props = {
  label: string
  children: React.ReactNode
  className?: string
}

/** A labelled aside for the one paragraph the reader must not skip. */
export function Callout({ label, children, className }: Props) {
  return (
    <aside
      className={cn(
        "my-8 rounded-sm border bg-card px-5 py-4 text-[15px] leading-relaxed",
        "[&_p]:m-0 [&_p+p]:mt-3",
        className,
      )}
    >
      <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.08em] text-signal">
        {label}
      </p>
      {children}
    </aside>
  )
}
