import type { Route } from "./+types/about"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { MetricTable } from "~/components/site/metric-table"
import { LinkButton } from "~/components/site/link-button"
import { profile } from "~/data/profile"

export function meta(_: Route.MetaArgs) {
  return [
    { title: `About — ${profile.name}` },
    {
      name: "description",
      content:
        "Hey, i'm yash,  MSc Data Science student at Hochschule Fulda working on applied machine learning and quantitative finance.",
    },
  ]
}

export default function About() {
  return (
    <>
      <PageHeader
        title={profile.name}
        summary="I am pursuing an MSc in Data Science at Hochschule Fulda, with a focus on applied machine learning, data engineering, generative AI and quantitative finance."
      />

      <Prose>
        <p>
          My technical strengths include integrating fragmented and heterogeneous data sources into
          structured, reliable databases, developing machine learning pipelines, and evaluating
          models through rigorous validation. I pay particular attention to data quality, data
          leakage, feature engineering, reproducibility and out-of-sample generalisation.
        </p>

        <h2>Education</h2>
        <MetricTable
          columns={[
            { key: "programme", label: "Programme" },
            { key: "institution", label: "Institution" },
            { key: "dates", label: "Dates", align: "right" },
          ]}
          rows={profile.education.map((e) => ({
            programme: e.programme,
            institution: `${e.institution}, ${e.place}`,
            dates: `${e.from} — ${e.to}`,
          }))}
        />

        <h2>Experience</h2>
        {profile.experience.map((x) => (
          <section key={x.org} className="mt-6 first:mt-0">
            <h3 className="m-0">
              {x.title} · {x.org}
            </h3>
            <p className="mt-1 font-mono tnum text-xs text-muted-foreground">
              {x.from} — {x.to} · {x.place}
            </p>
            <p className="mt-3">{x.summary}</p>
          </section>
        ))}

        <h2>Tools</h2>
        <MetricTable
          columns={[
            { key: "group", label: "Area" },
            { key: "items", label: "Tools and methods" },
          ]}
          rows={profile.tools.map((t) => ({ group: t.group, items: t.items.join(", ") }))}
        />

        <h2>Contact</h2>
        <p>{profile.seeking}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <LinkButton to={`mailto:${profile.email}`} variant="primary">
            {profile.email}
          </LinkButton>
          <LinkButton to="/pdf/yash-sharma-cv.pdf" icon="file">
            CV (PDF)
          </LinkButton>
          <LinkButton to={profile.links.linkedin} icon="arrow">
            LinkedIn
          </LinkButton>
          <LinkButton to={profile.links.github} icon="arrow">
            GitHub
          </LinkButton>
        </div>
      </Prose>
    </>
  )
}
