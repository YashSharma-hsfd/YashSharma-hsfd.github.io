import type { Route } from "./+types/home"
import { Link } from "react-router"
import { ArrowDown } from "lucide-react"
import { Container } from "~/components/site/container"
import { SectionHeading } from "~/components/site/section-heading"
import { WorkIndex } from "~/components/site/work-index"
import { WritingIndex } from "~/components/site/writing-index"
import { LinkButton } from "~/components/site/link-button"
import { profile } from "~/data/profile"
import { projects } from "~/data/projects"
import { posts } from "~/data/writing"

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${profile.name} — Data Science` },
    {
      name: "description",
      content:
        "Data Science MSc at Hochschule Fulda. Industrial machine learning, quantitative finance, and the reports behind them.",
    },
  ]
}

const record = [
  { k: "Pursuing", v: "MSc Data Science" },
  { k: "At", v: "Hochschule Fulda" },
  { k: "Before", v: "BTech CSE, RTU" },
  { k: "Working in", v: "Python · SQL · C++ · LangChain · LlamaIndex" },
  { k: "Focus", v: "Applied ML, data engineering, generative AI, MLOps and quantitative finance" },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Container className="pt-16 sm:pt-24 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <h1
              className="rise text-[2.6rem] leading-[1.02] tracking-[-0.035em] sm:text-[3.6rem] lg:text-[4.4rem]"
              style={{ "--rise-delay": "0ms" } as React.CSSProperties}
            >
              Models that survive
              <br />
              <span className="text-muted-foreground">out-of-sample.</span>
            </h1>
            <p
              className="rise mt-6 measure text-[1.1rem] leading-relaxed text-muted-foreground sm:text-[1.2rem]"
              style={{ "--rise-delay": "70ms" } as React.CSSProperties}
            >
              {profile.intro}
            </p>
            <div
              className="rise mt-8 flex flex-wrap gap-2"
              style={{ "--rise-delay": "130ms" } as React.CSSProperties}
            >
              <LinkButton to="#work" variant="primary" external className="gap-1.5">
                Selected work <ArrowDown className="size-3.5" strokeWidth={1.75} aria-hidden />
              </LinkButton>
              <LinkButton to="/pdf/stock-portfolio-report.pdf" icon="file">
                Read a report
              </LinkButton>
            </div>
          </div>

          <dl
            className="rise m-0 border-t-2 border-foreground"
            style={{ "--rise-delay": "180ms" } as React.CSSProperties}
          >
            {record.map((r) => (
              <div key={r.k} className="flex items-baseline justify-between gap-6 border-b py-2.5">
                <dt className="shrink-0 text-[11px] uppercase tracking-[0.08em] text-muted-foreground">{r.k}</dt>
                <dd className="m-0 text-right text-sm text-balance">{r.v}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-6 border-b py-2.5">
              <dt className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">Email</dt>
              <dd className="m-0 text-sm">
                <a href={`mailto:${profile.email}`} className="text-foreground">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 border-b py-2.5">
              <dt className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground">Code</dt>
              <dd className="m-0 text-sm">
                <a href={profile.links.github} className="text-foreground" rel="noreferrer">
                  GitHub
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </Container>

      {/* Work */}
      <Container className="mt-24 sm:mt-32">
        <SectionHeading id="work" title="Selected work" aside={`${projects.length} projects`} className="mb-6" />
        <WorkIndex projects={projects} animate />
      </Container>

      {/* Writing */}
      <Container className="mt-24">
        <SectionHeading
          title="Writing"
          aside={
            <Link to="/writing" viewTransition className="no-underline hover:text-foreground transition-colors">
              All notes →
            </Link>
          }
          className="mb-6"
        />
        <WritingIndex posts={posts} />
      </Container>

      {/* Contact */}
      <Container className="mt-24">
        <div className="border-t pt-10">
          <h2 className="measure text-[1.6rem] leading-tight tracking-tight sm:text-[2rem]">
            Open to working student roles and internships in Germany.
          </h2>
          <p className="mt-4 measure text-muted-foreground">
            If you are hiring for applied machine learning or data analysis and want to talk through
            any of the work above, the fastest route is email.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <LinkButton to={`mailto:${profile.email}`} variant="primary">
              {profile.email}
            </LinkButton>
            <LinkButton to={profile.links.linkedin} icon="arrow">
              LinkedIn
            </LinkButton>
            <LinkButton to={profile.links.github} icon="arrow">
              GitHub
            </LinkButton>
          </div>
        </div>
      </Container>
    </>
  )
}
