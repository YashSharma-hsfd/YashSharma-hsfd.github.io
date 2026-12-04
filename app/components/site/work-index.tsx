import { Link } from "react-router"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "~/data/projects"
import { cn } from "~/lib/utils"

/**
 * The work list as an index table: one row per project, columns a scanning
 * recruiter actually reads. Rows are links; the whole row responds to hover.
 * Collapses to a stacked list below md.
 */
export function WorkIndex({ projects, animate = false }: { projects: Project[]; animate?: boolean }) {
  return (
    <div>
      <div
        aria-hidden
        className="hidden md:grid grid-cols-[minmax(0,2.3fr)_minmax(0,1.3fr)_minmax(0,1.5fr)_minmax(0,1fr)] gap-6 px-3 pb-2 text-[11px] uppercase tracking-[0.08em] text-muted-foreground"
      >
        <span>Project</span>
        <span>Context</span>
        <span>Method</span>
        <span className="text-right">Result</span>
      </div>

      <ul className="m-0 list-none p-0 md:border-t">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            className={cn("border-b", animate && "rise")}
            style={animate ? ({ "--rise-delay": `${140 + i * 70}ms` } as React.CSSProperties) : undefined}
          >
            <Link
              to={p.href}
              viewTransition
              className={cn(
                "group grid gap-2 px-3 py-5 no-underline transition-colors",
                "md:grid-cols-[minmax(0,2.3fr)_minmax(0,1.3fr)_minmax(0,1.5fr)_minmax(0,1fr)] md:gap-6 md:items-baseline",
                "hover:bg-muted/60 focus-visible:bg-muted/60",
              )}
            >
              <span className="min-w-0">
                <span className="flex items-center gap-1.5 text-[1.05rem] font-medium tracking-tight text-foreground">
                  {p.name}
                  <ArrowUpRight
                    className="size-3.5 text-muted-foreground opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-px group-hover:-translate-y-px"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>
                <span className="mt-1 block text-sm leading-snug text-muted-foreground md:pr-6">
                  {p.summary}
                </span>
              </span>

              <span className="text-sm text-muted-foreground">
                <span className="md:hidden text-[11px] uppercase tracking-[0.08em]">Context · </span>
                {p.context}
              </span>

              <span className="text-sm text-muted-foreground">
                <span className="md:hidden text-[11px] uppercase tracking-[0.08em]">Method · </span>
                {p.method}
              </span>

              <span className="md:text-right">
                <span className="font-mono tnum text-[15px] text-foreground">{p.result.value}</span>
                <span className="block text-xs leading-snug text-muted-foreground">{p.result.label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
