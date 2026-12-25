export type Project = {
  slug: string
  href: string
  /** Short name used in the index table and navigation. */
  name: string
  /** Full title used on the project page. */
  title: string
  /** Problem and approach shown in the work list and project header. */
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
      "How can mechanics find reliable tuning advice when the evidence is scattered across German and English manuals, spreadsheets and forums? We combined keyword and semantic search with a knowledge graph linking engine parts, specifications and procedures so the system can cite sources across documents.",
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
      "Can production data help operators set the laser correction needed to reach a sensor’s target resistance? I fitted a linear regression for each resistance group, solved for the setting that would minimise the predicted error, and compared it with operator settings on held-out orders.",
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
      "How do six portfolio optimisation methods compare on unseen market data? I used daily prices for five stocks from 2016 to 2023 to calculate each portfolio’s weights, then held them fixed to compare risk and return in 2024.",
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
      "Which accounting and market factors consistently help explain excess stock returns? I used a genetic algorithm to search hundreds of factors, scored each combination with ordinary least squares regression and tracked how often each factor appeared across repeated runs.",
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
      "How does changing the share of each asset in a portfolio affect its risk and expected return? I built a Streamlit dashboard that uses Monte Carlo simulation to plot up to 8,000 possible portfolios and compare allocations from five optimisation methods.",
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
