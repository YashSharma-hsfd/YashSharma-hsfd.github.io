import { Container } from "./container"
import { cn } from "~/lib/utils"

/** Long-form body for project and writing pages. */
export function Prose({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <Container className={cn("mt-12 sm:mt-16", className)}>
      <article className="prose-site max-w-[78ch]">{children}</article>
    </Container>
  )
}
