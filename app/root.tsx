import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router"

import type { Route } from "./+types/root"
import "./app.css"
import { fontFaceCss, fontPreloads } from "~/fonts"
import { ThemeProvider, themeInitScript } from "~/components/theme-provider"
import { SiteHeader } from "~/components/site/site-header"
import { SiteFooter } from "~/components/site/site-footer"
import { Container } from "~/components/site/container"
import { Cursor } from "~/components/site/cursor"
import { profile } from "~/data/profile"

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  ...fontPreloads.map((href) => ({
    rel: "preload",
    href,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous" as const,
  })),
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content={profile.name} />
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-svh flex flex-col">
        <ThemeProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
          <Cursor />
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let title = "Something went wrong"
  let detail = "An unexpected error occurred."
  let stack: string | undefined

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "Page not found" : `Error ${error.status}`
    detail =
      error.status === 404
        ? "There is nothing at this address. The link may be old, or the page may have moved."
        : error.statusText || detail
  } else if (import.meta.env.DEV && error instanceof Error) {
    detail = error.message
    stack = error.stack
  }

  return (
    <Container className="py-24">
      <h1 className="text-3xl">{title}</h1>
      <p className="mt-3 text-muted-foreground measure">{detail}</p>
      <a href="/" className="mt-6 inline-block text-sm underline">
        Back to the index
      </a>
      {stack && (
        <pre className="mt-8 w-full overflow-x-auto rounded-sm border bg-muted p-4 text-xs">
          <code>{stack}</code>
        </pre>
      )}
    </Container>
  )
}
