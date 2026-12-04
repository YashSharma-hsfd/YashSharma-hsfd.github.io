import { useMemo, useState } from "react"
import { backtest, pct, universe, type Phase, type Strategy } from "~/data/backtest"
import { cn } from "~/lib/utils"

const W = 760
const H = 462
const M = { t: 50, r: 26, b: 54, l: 62 }
const IW = W - M.l - M.r
const IH = H - M.t - M.b

function pad([lo, hi]: [number, number], f: number): [number, number] {
  const s = (hi - lo) * f
  return [lo - s, hi + s]
}

type Laid = { r: Strategy; cx: number; cy: number; ly: number; best: boolean }

/**
 * Annualised return against volatility for six portfolio strategies, switchable
 * between the training window and the out-of-sample year. Pure SVG, no charting
 * dependency. Several strategies land almost on top of each other; that near-identity
 * is the finding, so labels stack with leader lines rather than hide.
 */
export function RiskReturnChart({ className }: { className?: string }) {
  const [phase, setPhase] = useState<Phase>("test")
  const [activeKey, setActiveKey] = useState<string | null>(null)

  const set = backtest[phase]
  const best = useMemo(
    () => set.rows.reduce((a, b) => (b.sharpe > a.sharpe ? b : a)),
    [set],
  )

  const laid = useMemo<Laid[]>(() => {
    const xs = set.rows.map((r) => r.vol)
    const ys = set.rows.map((r) => r.ret)
    const xd = pad([Math.min(...xs), Math.max(...xs)], 0.22)
    const yd = pad([Math.min(...ys), Math.max(...ys)], 0.18)
    if (yd[0] > 0) yd[0] = Math.max(0, yd[0] - 0.01)
    const X = (v: number) => M.l + ((v - xd[0]) / (xd[1] - xd[0])) * IW
    const Y = (v: number) => M.t + IH - ((v - yd[0]) / (yd[1] - yd[0])) * IH

    const placed: { x: number; y: number }[] = []
    return set.rows.map((r) => {
      const cx = X(r.vol)
      const cy = Y(r.ret)
      const isBest = r.key === best.key
      let ly = cy - (isBest ? 22 : 15)
      let guard = 0
      while (guard++ < 20 && placed.some((p) => Math.abs(p.x - cx) < 105 && Math.abs(p.y - ly) < 13)) {
        ly -= 13
      }
      placed.push({ x: cx, y: ly })
      return { r, cx, cy, ly, best: isBest }
    })
  }, [set, best])

  const domain = useMemo(() => {
    const xs = set.rows.map((r) => r.vol)
    const ys = set.rows.map((r) => r.ret)
    const xd = pad([Math.min(...xs), Math.max(...xs)], 0.22)
    const yd = pad([Math.min(...ys), Math.max(...ys)], 0.18)
    if (yd[0] > 0) yd[0] = Math.max(0, yd[0] - 0.01)
    return { xd, yd }
  }, [set])

  const active = set.rows.find((r) => r.key === activeKey) ?? best

  return (
    <div className={cn("rounded-sm border bg-card", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5">
        <h3 className="m-0 text-[15px] font-medium">Where each strategy landed</h3>
        <div role="group" aria-label="Evaluation window" className="inline-flex rounded-sm border p-0.5">
          {(["train", "test"] as Phase[]).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={phase === p}
              onClick={() => {
                setPhase(p)
                setActiveKey(null)
              }}
              className={cn(
                "rounded-[2px] px-3 py-1 text-xs font-medium transition-colors",
                phase === p
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {backtest[p].label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-2 pt-3 sm:px-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Scatter plot of annualised return against annualised volatility for six portfolio strategies."
          className="block h-auto w-full overflow-visible font-mono"
        >
          {/* grid + ticks */}
          {[0, 1, 2, 3, 4].map((i) => {
            const y = M.t + IH * (i / 4)
            const x = M.l + IW * (i / 4)
            const yv = domain.yd[1] - (domain.yd[1] - domain.yd[0]) * (i / 4)
            const xv = domain.xd[0] + (domain.xd[1] - domain.xd[0]) * (i / 4)
            return (
              <g key={i} className="text-muted-foreground">
                <line x1={M.l} x2={M.l + IW} y1={y} y2={y} className="stroke-border" />
                <line x1={x} x2={x} y1={M.t} y2={M.t + IH} className="stroke-border" />
                <text x={M.l - 10} y={y + 3.5} textAnchor="end" fontSize={10} fill="currentColor">
                  {pct(yv, 0)}
                </text>
                <text x={x} y={M.t + IH + 20} textAnchor="middle" fontSize={10} fill="currentColor">
                  {pct(xv, 0)}
                </text>
              </g>
            )
          })}
          <line x1={M.l} x2={M.l} y1={M.t} y2={M.t + IH} className="stroke-foreground" strokeWidth={1.2} />
          <line x1={M.l} x2={M.l + IW} y1={M.t + IH} y2={M.t + IH} className="stroke-foreground" strokeWidth={1.2} />
          <text
            x={M.l + IW / 2}
            y={H - 8}
            textAnchor="middle"
            fontSize={10}
            letterSpacing=".12em"
            className="fill-muted-foreground"
          >
            ANNUALISED VOLATILITY
          </text>
          <text
            x={15}
            y={M.t + IH / 2}
            textAnchor="middle"
            fontSize={10}
            letterSpacing=".12em"
            transform={`rotate(-90 15 ${M.t + IH / 2})`}
            className="fill-muted-foreground"
          >
            ANNUALISED RETURN
          </text>

          {/* points */}
          {laid.map((d, i) => {
            const isActive = active.key === d.r.key
            const r = d.best ? 8 : 6
            return (
              <g
                key={`${phase}-${d.r.key}`}
                tabIndex={0}
                role="button"
                aria-label={`${d.r.name}, Sharpe ${d.r.sharpe.toFixed(2)}`}
                onMouseEnter={() => setActiveKey(d.r.key)}
                onMouseLeave={() => setActiveKey(null)}
                onFocus={() => setActiveKey(d.r.key)}
                onBlur={() => setActiveKey(null)}
                className="cursor-pointer outline-none motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500"
                style={{ animationDelay: `${60 * i + 40}ms`, animationFillMode: "both" }}
              >
                {d.cy - d.ly > (d.best ? 26 : 19) && (
                  <line x1={d.cx} x2={d.cx} y1={d.cy - (d.best ? 11 : 9)} y2={d.ly + 3} className="stroke-border" />
                )}
                {d.best && (
                  <circle
                    cx={d.cx}
                    cy={d.cy}
                    r={15}
                    fill="none"
                    strokeDasharray="2 3"
                    className="stroke-signal opacity-70"
                  />
                )}
                <circle
                  cx={d.cx}
                  cy={d.cy}
                  r={isActive ? r + 3 : r}
                  className={cn(
                    "stroke-card transition-[r] duration-200",
                    d.best ? "fill-signal" : "fill-chart-2 opacity-80",
                  )}
                  strokeWidth={1.5}
                />
                <text
                  x={d.cx}
                  y={d.ly}
                  textAnchor="middle"
                  fontSize={9.5}
                  letterSpacing=".06em"
                  className={cn("pointer-events-none", d.best ? "fill-signal" : "fill-muted-foreground")}
                >
                  {d.r.name.toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      <dl className="m-0 grid grid-cols-2 gap-px border-t bg-border sm:grid-cols-3 md:grid-cols-6">
        <Readout k="Strategy" v={active.name} />
        <Readout k="Ann. return" v={pct(active.ret)} />
        <Readout k="Volatility" v={pct(active.vol)} />
        <Readout k="Sharpe" v={active.sharpe.toFixed(2)} />
        {phase === "test" && (
          <>
            <Readout k="Sortino" v={active.sortino!.toFixed(2)} />
            <Readout k="Max drawdown" v={active.drawdown == null ? "—" : pct(active.drawdown)} />
          </>
        )}
      </dl>

      <p className="m-0 border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
        {set.label} · {set.window} · {universe.join(", ")}. Hover or focus a point for its metrics.
        The highlighted point is the best Sharpe ratio in the window.
      </p>
    </div>
  )
}

function Readout({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-card px-3.5 py-2.5">
      <dt className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{k}</dt>
      <dd className="m-0 mt-0.5 font-mono tnum text-[15px] font-medium">{v}</dd>
    </div>
  )
}
