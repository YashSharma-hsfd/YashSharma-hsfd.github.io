/**
 * Self-hosted from /public/fonts. Inlined into <head> by root.tsx rather than
 * imported through app.css: on the dev server Vite injects CSS via JavaScript,
 * which is far too late for text that has already painted. Declared in the
 * document itself, the faces are known at parse time in dev and build alike,
 * the <link rel=preload> is the same request, and font-display: block means a
 * few milliseconds of blank rather than a fallback face that later re-flows.
 */

const latin =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
const latinExt =
  "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"

const face = (family: string, weight: string, file: string, range: string) =>
  `@font-face{font-family:"${family}";font-style:normal;font-weight:${weight};font-display:block;src:url("/fonts/${file}.woff2") format("woff2");unicode-range:${range}}`

export const fontFaceCss = [
  face("Instrument Sans Variable", "400 700", "instrument-sans-latin", latin),
  face("Instrument Sans Variable", "400 700", "instrument-sans-latin-ext", latinExt),
  face("Geist Mono Variable", "100 900", "geist-mono-latin", latin),
  face("Geist Mono Variable", "100 900", "geist-mono-latin-ext", latinExt),
].join("")

/** The two files every page needs before first paint. */
export const fontPreloads = ["/fonts/instrument-sans-latin.woff2", "/fonts/geist-mono-latin.woff2"]
