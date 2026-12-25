export type Project = {
  slug: string
  href: string
  /** Short name used in the index table and navigation. */
  name: string
  /** Full title used on the project page. */
  title: string
  /** One sentence that earns the click. */
  summary: string
  context: string
  year: string
  method: string
  /** The one number a scanning reader should take away. */
  result: { value: string; label: string }
  stack: string[]
  report?: { label: string; href: string }
}

export const projects: Project[] = [
  {
    slug: "knowledge-engine",
    href: "/work/knowledge-engine",
    name: "GraphRAG for Two-Stroke Engines",
    title: "Two-Stroke Knowledge Engine",
    summary:
      "Two-stroke engine knowledge lives in scattered PDFs, spreadsheets and forum threads, in two languages. A retrieval-augmented system that answers from them, and refuses when it should.",
    context: "HackXplore hackathon, team project",
    year: "2026",
    method: "Hybrid retrieval (BGE-M3 + BM25 → RRF → rerank) · GraphRAG · RAGAS-evaluated",
    result: { value: "0.90", label: "faithfulness, 5/5 adversarial refusals" },
    stack: ["Python", "FastAPI", "LlamaIndex", "BGE-M3", "ChromaDB", "Mistral", "RAGAS", "React"],
  },
  {
    slug: "laser-correction",
    href: "/work/laser-correction",
    name: "Linear Regression for Laser Trimming",
    title: "Laser Correction",
    summary:
      "A sensor manufacturer set the correction on its laser trimming line by operator judgement. We asked whether eight years of production data could set it better.",
    context: "Hochschule Fulda industry project, team of five",
    year: "2026",
    method: "OLS per resistance group, inverse-solved · MLflow · DVC",
    result: { value: "1,200", label: "production orders modelled" },
    stack: ["Python", "SQL", "Supabase", "scikit-learn", "MLflow", "DVC"],
  },
  {
    slug: "portfolio-optimisation",
    href: "/work/portfolio-optimisation",
    name: "Backtesting Six Portfolio Optimisers",
    title: "Six ways to build a portfolio",
    summary:
      "Every optimiser looks good on the window you fitted it to. The only question worth asking is which one still works on a year it has never seen.",
    context: "Applications of Data Science in Finance",
    year: "2025",
    method: "Markowitz, risk parity, CVaR, GA, shrinkage · backtested",
    result: { value: "2.20", label: "best out-of-sample Sharpe" },
    stack: ["Python", "PyPortfolioOpt", "SciPy", "statsmodels", "pandas"],
    report: { label: "Full report (PDF)", href: "/pdf/stock-portfolio-report.pdf" },
  },
  {
    slug: "alpha-generation",
    href: "/work/alpha-generation",
    name: "Factor Selection with a Genetic Algorithm",
    title: "Searching for alpha",
    summary:
      "With a few hundred accounting and market factors available, the hard part is not fitting a model. It is deciding which handful of factors to fit it on.",
    context: "Research project, factor investing",
    year: "2025",
    method: "Genetic algorithm over factor subsets · OLS scoring",
    result: { value: "3-factor", label: "Fama–French baseline to beat" },
    stack: ["Python", "statsmodels", "NumPy", "pandas"],
  },
  {
    slug: "finance-dashboard",
    href: "/work/finance-dashboard",
    name: "Monte Carlo Portfolio Dashboard",
    title: "Finance Dashboard",
    summary:
      "Portfolio theory is easier to believe once you can drag the inputs around and watch the frontier move. So I built something you can drag.",
    context: "Interactive tool, Streamlit",
    year: "2025",
    method: "Monte Carlo frontier · five optimisers · CVaR at 95%",
    result: { value: "8,000", label: "portfolios per frontier" },
    stack: ["Python", "Streamlit", "Plotly", "NumPy", "pandas"],
  },
]

export function projectBySlug(slug: string) {
  const p = projects.find((x) => x.slug === slug)
  if (!p) throw new Error(`Unknown project: ${slug}`)
  return p
}

export function adjacentProjects(slug: string) {
  const i = projects.findIndex((x) => x.slug === slug)
  return {
    prev: i > 0 ? projects[i - 1] : undefined,
    next: i < projects.length - 1 ? projects[i + 1] : undefined,
  }
}
