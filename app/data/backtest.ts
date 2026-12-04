/**
 * Every figure here is lifted from the project report, tables in
 * sections 3.3.1 (training) and 3.3.2 (out-of-sample test).
 *
 * Robust shrinkage's max drawdown is misprinted in the source table
 * (it repeats the Sortino value), so it is carried as null, not guessed.
 */

export type Phase = "train" | "test"

export type Strategy = {
  key: string
  name: string
  ret: number
  vol: number
  sharpe: number
  sortino?: number
  drawdown?: number | null
}

export const backtest: Record<Phase, { label: string; window: string; rows: Strategy[] }> = {
  train: {
    label: "Training",
    window: "2016-01-01 to 2023-12-31",
    rows: [
      { key: "ga", name: "Genetic Algorithm", ret: 0.241, vol: 0.221, sharpe: 1.089 },
      { key: "mkw", name: "Markowitz", ret: 0.252, vol: 0.232, sharpe: 1.086 },
      { key: "rob", name: "Robust (Shrinkage)", ret: 0.251, vol: 0.232, sharpe: 1.086 },
      { key: "rp", name: "Risk Parity", ret: 0.158, vol: 0.171, sharpe: 0.926 },
      { key: "cvar", name: "CVaR", ret: 0.126, vol: 0.16, sharpe: 0.79 },
      { key: "mv", name: "Minimum Variance", ret: 0.125, vol: 0.16, sharpe: 0.784 },
    ],
  },
  test: {
    label: "Out-of-sample",
    window: "2023-12-31 to 2024-12-31",
    rows: [
      { key: "ga", name: "Genetic Algorithm", ret: 0.3339, vol: 0.1424, sharpe: 2.2036, sortino: 3.4193, drawdown: -0.079 },
      { key: "rob", name: "Robust (Shrinkage)", ret: 0.3466, vol: 0.1527, sharpe: 2.1389, sortino: 3.3338, drawdown: null },
      { key: "mkw", name: "Markowitz", ret: 0.3462, vol: 0.1534, sharpe: 2.1265, sortino: 3.3162, drawdown: -0.0838 },
      { key: "rp", name: "Risk Parity", ret: 0.1609, vol: 0.094, sharpe: 1.4991, sortino: 2.1895, drawdown: -0.0533 },
      { key: "mv", name: "Minimum Variance", ret: 0.0676, vol: 0.1027, sharpe: 0.4635, sortino: 0.7188, drawdown: -0.0714 },
      { key: "cvar", name: "CVaR", ret: 0.0656, vol: 0.1025, sharpe: 0.4442, sortino: 0.6878, drawdown: -0.0717 },
    ],
  },
}

export const universe = ["AAPL", "JPM", "JNJ", "XOM", "PG"] as const

export const pct = (v: number, digits = 1) => `${(v * 100).toFixed(digits)}%`
