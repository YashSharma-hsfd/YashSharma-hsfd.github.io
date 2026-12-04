import { cn } from "~/lib/utils"

type Props = {
  id?: string
  title: string
  aside?: React.ReactNode
  className?: string
}

export function SectionHeading({ id, title, aside, className }: Props) {
  return (
    <div className={cn("flex items-baseline justify-between gap-6 border-b pb-3", className)}>
      <h2 id={id} className="text-[1.35rem] tracking-tight scroll-mt-20">
        {title}
      </h2>
      {aside && <div className="text-sm text-muted-foreground">{aside}</div>}
    </div>
  )
}
