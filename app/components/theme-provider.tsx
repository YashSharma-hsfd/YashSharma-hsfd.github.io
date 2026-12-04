import { createContext, useContext, useEffect, useState } from "react"

export type Theme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  setTheme: (next: Theme) => void
  toggle: () => void
}

const STORAGE_KEY = "theme"

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * Runs before hydration (inlined in root.tsx) so the first paint is already the
 * right theme, and decides once whether the custom cursor applies. Both are
 * root-element class changes; doing them here means nothing mutates <html>
 * after paint, which would otherwise force a full-document style pass.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)});var r=(t==='light'||t==='dark')?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var e=document.documentElement;e.classList.remove('light','dark');e.classList.add(r);e.style.colorScheme=r;if(matchMedia('(pointer: fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){e.classList.add('has-cursor')}}catch(e){}})();`

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function readStored(): Theme | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    return v === "light" || v === "dark" ? v : null
  } catch {
    return null
  }
}

function readPainted(): Theme {
  if (typeof document === "undefined") return "light"
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function paint(theme: Theme) {
  const root = document.documentElement
  root.classList.remove("light", "dark")
  root.classList.add(theme)
  root.style.colorScheme = theme
}

type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> }
}

/**
 * Applies the theme through the View Transitions API where available, marking
 * the document so app.css can pick the diagonal wipe instead of the navigation
 * cross-fade. The marker is removed once the transition settles.
 */
function apply(theme: Theme) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const doc = document as VTDocument
  if (reduce || typeof doc.startViewTransition !== "function") {
    paint(theme)
    return
  }
  const root = document.documentElement
  root.dataset.vt = "theme"
  const vt = doc.startViewTransition(() => paint(theme))
  vt.finished.finally(() => {
    delete root.dataset.vt
  })
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Start from what the inline script already painted, so there is no
  // post-hydration state change and no re-render of the tree on mount.
  const [theme, setThemeState] = useState<Theme>(readPainted)

  // Follow the OS only while the visitor has not chosen explicitly.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => {
      if (readStored()) return
      const next = systemTheme()
      paint(next)
      setThemeState(next)
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  const setTheme = (next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage unavailable */
    }
    apply(next)
    setThemeState(next)
  }

  const toggle = () => setTheme(theme === "dark" ? "light" : "dark")

  return <ThemeContext value={{ theme, setTheme, toggle }}>{children}</ThemeContext>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>")
  return ctx
}
