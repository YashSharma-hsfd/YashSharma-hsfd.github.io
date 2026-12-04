import { Link, NavLink } from "react-router"
import { cn } from "~/lib/utils"
import { Container } from "./container"
import { ThemeToggle } from "./theme-toggle"
import { profile } from "~/data/profile"

const nav = [
  { to: "/#work", label: "Work" },
  { to: "/writing", label: "Writing" },
  { to: "/about", label: "About" },
]

export function SiteHeader() {
  return (
    <header className="masthead sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-14 items-center justify-between gap-6">
        <Link
          to="/"
          viewTransition
          className="shrink-0 whitespace-nowrap font-medium tracking-tight text-foreground no-underline"
          aria-label={`${profile.name}, home`}
        >
          {profile.name}
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-2">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              viewTransition
              className={({ isActive }) =>
                cn(
                  "nav-link rounded-sm px-2 py-1.5 text-[13px] sm:px-2.5 sm:text-sm no-underline",
                  "text-muted-foreground hover:text-foreground",
                  isActive && item.to !== "/#work" && "text-foreground",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <span aria-hidden className="mx-1 h-4 w-px bg-border sm:mx-2" />
          <ThemeToggle />
        </nav>
      </Container>
    </header>
  )
}
