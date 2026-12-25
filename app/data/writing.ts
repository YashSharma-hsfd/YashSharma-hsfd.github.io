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
      "Does the relationship between caffeine intake and anxiety vary with how much people sleep? I analysed 11,000 wellbeing records, comparing anxiety scores across sleep and caffeine intake groups and using correlation analysis to explore how stress and other lifestyle factors relate to anxiety.",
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
      "How well can a bank predict which customers will subscribe to a term deposit before making a marketing call? I reproduced a convolutional neural network (CNN) from a published study and tested how its performance changes when I exclude call duration, a feature available only after the call, and vary the proportion of subscribers in the test data.",
    kind: "Coursework",
    year: "2026",
    method: "1-D CNN · class resampling · SHAP",
    tags: ["1-D CNN", "Model evaluation", "SHAP"],
  },
]
