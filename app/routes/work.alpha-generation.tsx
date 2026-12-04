import type { Route } from "./+types/work.alpha-generation"
import { Link } from "react-router"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { Callout } from "~/components/site/callout"
import { ProjectNav } from "~/components/site/project-nav"
import { projectBySlug } from "~/data/projects"
import { profile } from "~/data/profile"

const project = projectBySlug("alpha-generation")

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${project.title} — ${profile.name}` },
    { name: "description", content: project.summary },
  ]
}

export default function AlphaGeneration() {
  return (
    <>
      <PageHeader
        back={{ to: "/#work", label: "Work" }}
        title={project.title}
        summary={project.summary}
        meta={[
          { label: "Type", value: "Research project" },
          { label: "Method", value: "Genetic algorithm over factor subsets" },
          { label: "Baselines", value: "CAPM · Fama–French 3-factor" },
          { label: "Data", value: "Wharton / WRDS factor panel, Kenneth French library" },
          { label: "Stack", value: project.stack.join(" · ") },
        ]}
      />

      <Prose>
        <h2>Why search at all</h2>
        <p>
          The number of ways to choose, say, five factors out of several hundred is astronomically
          large. You cannot enumerate it, and stepwise selection walks into local optima and overfits
          along the way. A genetic algorithm is a reasonable middle ground: represent a candidate
          factor set as a chromosome, score it, and let selection, crossover and mutation explore the
          space.
        </p>

        <h2>The baselines</h2>
        <p>
          A raw return number means nothing without something to measure it against. Two standard
          asset pricing models supply that floor.
        </p>
        <p>
          <strong>CAPM</strong> explains a stock's excess return with a single factor, its exposure to
          the market. Whatever the model cannot explain shows up in the intercept, and that intercept
          is alpha.
        </p>
        <p>
          <strong>Fama–French three-factor</strong> adds size and value to the market factor. It is a
          harder floor to clear, because a lot of what looks like skill under CAPM turns out to be a
          size or value tilt in disguise. Factor data comes from the Kenneth French data library, so
          the baseline is the same one the literature uses.
        </p>

        <Callout label="The scoring loop">
          <p>
            Each candidate factor set is fitted by OLS against excess returns. The regression's
            explanatory power becomes that chromosome's fitness, the fittest survive to breed, and the
            population converges toward factor combinations that carry real signal.
          </p>
        </Callout>

        <h2>Separating signal from luck</h2>
        <p>
          A genetic algorithm is stochastic, so one run tells you very little. Run it once and you
          learn what that particular random seed happened to find.
        </p>
        <p>
          So the search was repeated many times and the <strong>selection frequency</strong> of each
          factor was tracked across runs. A factor chosen in most runs is doing real work. A factor
          that appears in one run and never again is an artefact of that run's initial population.
          This is the same logic as the bootstrap stability selection used on the{" "}
          <Link to="/work/laser-correction" viewTransition>laser project</Link>, arrived at from a different
          direction: repeat the procedure, and trust only what keeps coming back.
        </p>
        <p>
          The factors that survived that filter came from the usual accounting families, balance
          sheet change measures, cash-based valuation ratios, and multi-year profitability trends,
          alongside the standard market factors.
        </p>

      </Prose>

      <ProjectNav slug={project.slug} />
    </>
  )
}
