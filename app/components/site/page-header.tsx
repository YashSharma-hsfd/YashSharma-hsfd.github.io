import { Link } from "react-router"
import { ArrowLeft } from "lucide-react"
import { Container } from "./container"
import { MetaList, type MetaItem } from "./meta-list"
import { cn } from "~/lib/utils"

type Props = {
  title: string
  summary?: string
  back?: { to: string; label: string }
  meta?: MetaItem[]
  actions?: React.ReactNode
  className?: string
}

export function PageHeader({ title, summary, back, meta, actions, className }: Props) {
  return (
    <Container className={cn("pt-10 sm:pt-16", className)}>
      {back && (
        <Link
          to={back.to}
          viewTransition
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground no-underline transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" strokeWidth={1.75} aria-hidden />
          {back.label}
        </Link>
      )}
      <h1
        className={cn(
          "text-[2rem] leading-[1.05] sm:text-[2.75rem] tracking-[-0.03em]",
          back && "mt-6",
        )}
      >
        {title}
      </h1>
      {summary && (
        <p className="mt-4 measure text-[1.1rem] leading-relaxed text-muted-foreground sm:text-[1.2rem]">
          {summary}
        </p>
      )}
      {meta && meta.length > 0 && <MetaList items={meta} className="mt-8" />}
      {actions && <div className="mt-6 flex flex-wrap gap-2">{actions}</div>}
    </Container>
  )
}
