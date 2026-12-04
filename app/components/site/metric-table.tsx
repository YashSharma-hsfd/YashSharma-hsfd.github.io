import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table"
import { cn } from "~/lib/utils"

export type Column<Row> = {
  key: keyof Row & string
  label: string
  align?: "left" | "right"
  /** Render numbers in mono with tabular figures. Defaults to true for right-aligned columns. */
  mono?: boolean
}

type Props<Row extends Record<string, React.ReactNode>> = {
  columns: Column<Row>[]
  rows: Row[]
  /** Predicate marking the row a reader should notice first. */
  highlight?: (row: Row) => boolean
  caption?: React.ReactNode
  className?: string
}

export function MetricTable<Row extends Record<string, React.ReactNode>>({
  columns,
  rows,
  highlight,
  caption,
  className,
}: Props<Row>) {
  return (
    <div className={cn("overflow-x-auto rounded-sm border", className)}>
      <Table className="min-w-[520px]">
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((c) => (
              <TableHead
                key={c.key}
                className={cn(
                  "h-9 text-[11px] uppercase tracking-[0.08em] text-muted-foreground",
                  (c.align ?? "left") === "right" && "text-right",
                )}
              >
                {c.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => {
            const hot = highlight?.(row) ?? false
            return (
              <TableRow
                key={i}
                data-highlight={hot || undefined}
                className={cn(hot && "bg-signal/[0.06] hover:bg-signal/[0.09]")}
              >
                {columns.map((c) => {
                  const right = (c.align ?? "left") === "right"
                  const mono = c.mono ?? right
                  return (
                    <TableCell
                      key={c.key}
                      className={cn(
                        "py-2.5",
                        right && "text-right",
                        mono && "font-mono tnum text-[13px]",
                        hot && c === columns[0] && "font-medium",
                      )}
                    >
                      {hot && c === columns[0] && (
                        <span
                          aria-hidden
                          className="mr-2 inline-block size-1.5 -translate-y-px rounded-full bg-signal"
                        />
                      )}
                      {row[c.key]}
                    </TableCell>
                  )
                })}
              </TableRow>
            )
          })}
        </TableBody>
        {caption && (
          <TableCaption className="mt-0 border-t px-3 py-2.5 text-left text-xs leading-relaxed">
            {caption}
          </TableCaption>
        )}
      </Table>
    </div>
  )
}
