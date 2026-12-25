import { Link } from "react-router"
import { ArrowUpRight, FileText } from "lucide-react"
import { cn } from "~/lib/utils"

type Props = {
  to: string
  children: React.ReactNode
  variant?: "primary" | "outline"
  /** Force an <a> even for internal-looking hrefs (PDFs, mailto). */
  external?: boolean
  icon?: "arrow" | "file" | "none"
  className?: string
  disabled?: boolean
}

const base =
  "btn-sweep inline-flex h-9 items-center gap-2 rounded-sm px-3.5 text-sm font-medium no-underline"
const variants = {
  primary: "bg-foreground text-background",
  outline: "border bg-transparent text-foreground",
}

/** Buttons that navigate. Real links, so they work before hydration and open in new tabs. */
export function LinkButton({ to, children, variant = "outline", external, icon = "none", className, disabled }: Props) {
  const isDocument = /\.(pdf|pptx?)(?:[?#]|$)/i.test(to)
  const isExternal = external ?? /^(https?:|mailto:|\/pdf\/)/.test(to)
  const Icon = icon === "arrow" ? ArrowUpRight : icon === "file" ? FileText : null
  const cls = cn(base, variants[variant], disabled && "pointer-events-none opacity-50", className)
  const inner = (
    <>
      {children}
      {Icon && <Icon className="size-3.5" strokeWidth={1.75} aria-hidden />}
    </>
  )
  if (isDocument || isExternal) {
    return (
      <a
        data-slot="link-button"
        href={to}
        target={isDocument ? "_blank" : undefined}
        className={cls}
        aria-disabled={disabled || undefined}
        rel="noreferrer"
      >
        {inner}
      </a>
    )
  }
  return (
    <Link data-slot="link-button" to={to} className={cls} aria-disabled={disabled || undefined} viewTransition>
      {inner}
    </Link>
  )
}
