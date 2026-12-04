import { Moon, Sun } from "lucide-react"
import { useTheme } from "~/components/theme-provider"
import { cn } from "~/lib/utils"

/**
 * One control, two states. The icon is chosen by CSS from the html class the
 * init script sets before paint, not from React state, so it is correct on the
 * very first frame and never flips after hydration.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      title="Switch between light and dark"
      aria-label="Switch between light and dark"
      className={cn(
        "inline-flex size-8 items-center justify-center rounded-sm text-muted-foreground",
        "transition-colors hover:bg-muted hover:text-foreground",
        className,
      )}
    >
      <Sun className="hidden size-4 dark:block" strokeWidth={1.75} aria-hidden />
      <Moon className="size-4 dark:hidden" strokeWidth={1.75} aria-hidden />
    </button>
  )
}
