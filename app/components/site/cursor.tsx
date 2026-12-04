import { useEffect, useRef } from "react"

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, summary'

/**
 * A small instrument cursor: a dot that tracks the pointer exactly and a thin
 * ring that follows with a little lag, opening up over anything interactive.
 *
 * Whether it applies is decided by the inline init script before first paint
 * (html.has-cursor), so nothing here touches the root element after mount.
 * The two elements are position: fixed, contained, and blended individually,
 * so their per-frame updates never invalidate layout outside themselves.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!document.documentElement.classList.contains("has-cursor")) return
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let x = -100
    let y = -100
    let rx = x
    let ry = y
    let raf = 0
    let visible = false
    let hot = false

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
      const nowHot = !!(e.target as Element | null)?.closest?.(INTERACTIVE)
      if (nowHot !== hot) {
        hot = nowHot
        ring.dataset.hot = hot ? "true" : "false"
      }
      if (!visible) {
        visible = true
        dot.dataset.on = "true"
        ring.dataset.on = "true"
      }
    }

    const tick = () => {
      // Exponential ease toward the pointer; the lag is the instrument feel.
      rx += (x - rx) * 0.22
      ry += (y - ry) * 0.22
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(tick)
    }

    const hide = () => {
      visible = false
      dot.dataset.on = "false"
      ring.dataset.on = "false"
    }
    const onDown = () => (ring.dataset.down = "true")
    const onUp = () => (ring.dataset.down = "false")

    window.addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("mouseleave", hide)
    window.addEventListener("blur", hide)
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      document.removeEventListener("mouseleave", hide)
      window.removeEventListener("blur", hide)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} aria-hidden className="cursor-dot" data-on="false" />
      <div ref={ringRef} aria-hidden className="cursor-ring" data-on="false" data-hot="false" data-down="false">
        <span className="cursor-ring-shape" />
      </div>
    </>
  )
}
