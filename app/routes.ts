import { type RouteConfig, index, route } from "@react-router/dev/routes"

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("writing", "routes/writing.tsx"),
  route("writing/anxiety-lifestyle", "routes/writing.anxiety-lifestyle.tsx"),
  route("writing/cnn-reproduction", "routes/writing.cnn-reproduction.tsx"),
  route("work/knowledge-engine", "routes/work.knowledge-engine.tsx"),
  route("work/laser-correction", "routes/work.laser-correction.tsx"),
  route("work/portfolio-optimisation", "routes/work.portfolio-optimisation.tsx"),
  route("work/alpha-generation", "routes/work.alpha-generation.tsx"),
  route("work/finance-dashboard", "routes/work.finance-dashboard.tsx"),
] satisfies RouteConfig
