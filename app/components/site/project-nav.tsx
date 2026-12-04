import { Link } from "react-router"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { adjacentProjects } from "~/data/projects"
import { Container } from "./container"

export function ProjectNav({ slug }: { slug: string }) {
  const { prev, next } = adjacentProjects(slug)
  return (
    <Container className="mt-16">
      <nav aria-label="Other projects" className="grid gap-px overflow-hidden rounded-sm border bg-border sm:grid-cols-2">
        <div className="bg-card">
          {prev && (
            <Link to={prev.href} viewTransition className="group block px-4 py-4 no-underline transition-colors hover:bg-muted/60">
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <ArrowLeft className="size-3.5" strokeWidth={1.75} aria-hidden /> Previous
              </span>
              <span className="mt-1 block font-medium tracking-tight text-foreground">{prev.name}</span>
            </Link>
          )}
        </div>
        <div className="bg-card">
          {next && (
            <Link to={next.href} viewTransition className="group block px-4 py-4 text-right no-underline transition-colors hover:bg-muted/60">
              <span className="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
                Next <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="mt-1 block font-medium tracking-tight text-foreground">{next.name}</span>
            </Link>
          )}
        </div>
      </nav>
    </Container>
  )
}
