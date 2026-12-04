import type { Config } from "@react-router/dev/config"

export default {
  // No runtime server. Every route in routes.ts is rendered to static HTML at
  // build time, so link previews and crawlers see real content, not a JS shell.
  ssr: false,
  prerender: true,
} satisfies Config
