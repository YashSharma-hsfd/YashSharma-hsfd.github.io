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
        "Short analyses and worked problems: wellbeing data, collinearity, reproducibility, and a paper reproduction.",
    },
  ]
}

export default function Writing() {
  return (
    <>
      <PageHeader
        title="Writing"
        summary="Analyses short enough to read in one sitting. Mostly coursework, written up properly because the writing up is where you find out whether you understood it."
      />
      <Container className="mt-12">
        <WritingIndex posts={posts} />
      </Container>
    </>
  )
}
