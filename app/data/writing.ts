export type Post = {
  slug: string
  href?: string
  title: string
  summary: string
  kind: "Analysis" | "Coursework"
  year: string
  method: string
  tags: string[]
}

export const posts: Post[] = [
  {
    slug: "anxiety-lifestyle",
    href: "/writing/anxiety-lifestyle",
    title: "What 11,000 people can tell you about sleep, caffeine and anxiety",
    summary:
      "Four questions written down before touching the data. Sleep explains 24% of the variance in anxiety, caffeine about half that, and the question about whether therapy helps turns out to be unanswerable with this design, which is the result.",
    kind: "Analysis",
    year: "2025",
    method: "EDA · correlation · OLS",
    tags: ["EDA", "OLS", "Causal caution"],
  },
  {
    slug: "data-mining",
    title: "Four data mining problems, worked end to end",
    summary:
      "Linear regression read for its coefficients rather than its score. Collinearity found and addressed with VIF. A review of what makes machine learning results irreproducible. A paper reproduced with a 1-D CNN, class balancing and SHAP.",
    kind: "Coursework",
    year: "2025",
    method: "VIF · 1-D CNN · SHAP",
    tags: ["VIF", "SHAP", "1-D CNN", "Reproducibility"],
  },
]
