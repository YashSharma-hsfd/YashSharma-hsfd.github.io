import type { Route } from "./+types/about"
import { Link } from "react-router"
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
        "Data Science MSc at Hochschule Fulda, two machine learning internships, and a background in computer science engineering.",
    },
  ]
}

export default function About() {
  return (
    <>
      <PageHeader
        title={profile.name}
        summary="I am reading for an MSc in Data Science at Hochschule Fulda, with a computer science engineering degree behind it and two machine learning internships along the way."
      />

      <Prose>
        <p>
          Most of what I enjoy sits at the two ends of a project that people tend to skip. At the
          front, the unglamorous work of turning six disconnected production tables into one dataset
          you can actually trust. At the back, working out whether a result means anything, or
          whether it is leakage, an overfitted window, or a correlation pointing the wrong way down a
          causal arrow.
        </p>
        <p>
          The <Link to="/work/laser-correction" viewTransition>laser correction project</Link> is the clearest
          example. The interesting output was not a model that worked. It was establishing, with
          evidence, that the target was not predictable from the data available.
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
        <p>The fastest route is email. {profile.seeking}</p>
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
