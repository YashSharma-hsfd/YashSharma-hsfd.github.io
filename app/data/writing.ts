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
    title: "Sleep, caffeine and anxiety in 11,000 records",
    summary:
      "Average anxiety was 7.14 out of 10 among those who slept five hours or less, versus 3.06 among those who slept more than nine hours. How much sleep contributed to that gap remains open.",
    kind: "Analysis",
    year: "2025",
    method: "EDA · correlation · OLS",
    tags: ["EDA", "OLS", "Causal caution"],
  },
  {
    slug: "cnn-reproduction",
    href: "/writing/cnn-reproduction",
    title: "Reproducing a bank-marketing CNN",
    summary:
      "Removing call duration lowered the SMOTE-trained CNN’s F1 from 0.534 to 0.369 on the same 9,043 untouched records. The rerun also tests how balancing the holdout changes the score.",
    kind: "Coursework",
    year: "2026",
    method: "1-D CNN · class resampling · SHAP",
    tags: ["1-D CNN", "Model evaluation", "SHAP"],
  },
]
