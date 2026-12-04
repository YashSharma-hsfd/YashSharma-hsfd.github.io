import { Link } from "react-router"
import { Container } from "./container"
import { profile } from "~/data/profile"

const links = [
  { to: "/#work", label: "Work", external: false },
  { to: "/writing", label: "Writing", external: false },
  { to: "/about", label: "About", external: false },
  { to: profile.links.linkedin, label: "LinkedIn", external: true },
  { to: profile.links.github, label: "GitHub", external: true },
]

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t">
      <Container className="flex flex-col gap-4 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="m-0">
          {profile.name} · {profile.location}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map((l) =>
            l.external ? (
              <a
                key={l.label}
                href={l.to}
                className="no-underline hover:text-foreground transition-colors"
                rel="noreferrer"
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.label}
                to={l.to}
                viewTransition
                className="no-underline hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>
      </Container>
    </footer>
  )
}
