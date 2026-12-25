import type { Route } from "./+types/writing"
import { PageHeader } from "~/components/site/page-header"
import { Container } from "~/components/site/container"
import { WritingIndex } from "~/components/site/writing-index"
import { posts } from "~/data/writing"
import { profile } from "~/data/profile"

export function meta(_: Route.MetaArgs) {
  return [
    { title: `Writing — ${profile.name}` },
    {
      name: "description",
      content:
        "Short analyses of sleep and anxiety, and of how test-set resampling changes a bank-marketing CNN’s results.",
    },
  ]
}

export default function Writing() {
  return (
    <>
      <PageHeader
        title="Writing"
        summary="Short reports on what the data reveals. I use exploratory data analysis and statistical modelling to examine relationships between variables, compare machine learning models on unseen data, and use SHAP values to identify which features drive individual predictions. Each report discusses how study design and data quality shape the conclusions we can draw."
      />
      <Container className="mt-12">
        <WritingIndex posts={posts} />
      </Container>
    </>
  )
}
