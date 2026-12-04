import type { Route } from "./+types/work.portfolio-optimisation"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { Container } from "~/components/site/container"
import { SectionHeading } from "~/components/site/section-heading"
import { MetricTable } from "~/components/site/metric-table"
import { Callout } from "~/components/site/callout"
import { LinkButton } from "~/components/site/link-button"
import { ProjectNav } from "~/components/site/project-nav"
import { RiskReturnChart } from "~/components/site/risk-return-chart"
import { projectBySlug } from "~/data/projects"
import { backtest, pct, universe } from "~/data/backtest"
import { profile } from "~/data/profile"

const project = projectBySlug("portfolio-optimisation")

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${project.title} — ${profile.name}` },
    { name: "description", content: project.summary },
  ]
}

const testRows = backtest.test.rows.map((r) => ({
  strategy: r.name,
  ret: pct(r.ret),
  vol: pct(r.vol),
  sharpe: r.sharpe.toFixed(2),
  sortino: r.sortino!.toFixed(2),
  dd: r.drawdown == null ? "—" : pct(r.drawdown),
}))

const trainRows = backtest.train.rows.map((r) => ({
  strategy: r.name,
  ret: pct(r.ret),
  vol: pct(r.vol),
  sharpe: r.sharpe.toFixed(3),
}))

export default function PortfolioOptimisation() {
  return (
    <>
      <PageHeader
        back={{ to: "/#work", label: "Work" }}
        title={project.title}
        summary={project.summary}
        meta={[
          { label: "Course", value: "Applications of Data Science in Finance" },
          { label: "My section", value: "Portfolio optimisation" },
          { label: "Universe", value: universe.join(" · "), mono: true },
          { label: "Train / test", value: "2016–2023 / 2024", mono: true },
          { label: "Stack", value: project.stack.join(" · ") },
        ]}
        actions={
          <>
            <LinkButton to={project.report!.href} variant="primary" icon="file">
              {project.report!.label}
            </LinkButton>
            <LinkButton to="#chart" external>
              Jump to the results
            </LinkButton>
          </>
        }
      />

      <Prose>
        <h2>The setup</h2>
        <p>
          Five large US companies, deliberately drawn from five different sectors so that no single
          industry shock drives the whole result: Apple in technology, JPMorgan Chase in financials,
          Johnson &amp; Johnson in healthcare, Exxon Mobil in energy, Procter &amp; Gamble in consumer
          goods.
        </p>
        <p>
          Six construction methods were fitted on daily data from January 2016 to December 2023, then
          frozen and evaluated on 2024 alone. Nothing was refitted during the test window, so the
          out-of-sample numbers are the ones that count.
        </p>
        <ul>
          <li>
            <strong>Mean-variance (Markowitz)</strong>: the classical frontier, maximising return for a
            given volatility.
          </li>
          <li>
            <strong>Minimum variance</strong>: the lowest-volatility point on that frontier, ignoring
            return entirely.
          </li>
          <li>
            <strong>Risk parity</strong>: allocate so that every asset contributes the same share of
            total portfolio risk.
          </li>
          <li>
            <strong>CVaR</strong>: minimise expected loss in the worst 5% of outcomes rather than
            variance.
          </li>
          <li>
            <strong>Genetic algorithm</strong>: search the weight space directly, without assuming the
            covariance structure is stable.
          </li>
          <li>
            <strong>Robust (shrinkage)</strong>: Markowitz, but with the covariance matrix shrunk toward
            a structured estimate.
          </li>
        </ul>
      </Prose>

      <Container className="mt-14">
        <SectionHeading id="chart" title="Risk against return" aside="Interactive" className="mb-6" />
        <RiskReturnChart />
        <p className="mt-5 measure text-[15.5px] leading-[1.7] text-foreground/90">
          Switch between the two windows and watch the ordering change. On the training data
          Markowitz and the genetic algorithm are separated by three thousandths of a Sharpe ratio,
          which is noise. On unseen data the gap opens up, and the ranking of the defensive strategies
          reverses relative to what their training volatility suggested.
        </p>
      </Container>

      <Prose className="mt-14">
        <h2>Out-of-sample results</h2>
        <MetricTable
          columns={[
            { key: "strategy", label: "Strategy" },
            { key: "ret", label: "Ann. return", align: "right" },
            { key: "vol", label: "Volatility", align: "right" },
            { key: "sharpe", label: "Sharpe", align: "right" },
            { key: "sortino", label: "Sortino", align: "right" },
            { key: "dd", label: "Max DD", align: "right" },
          ]}
          rows={testRows}
          highlight={(r) => r.strategy === "Genetic Algorithm"}
          caption="Performance on 2024, with weights fixed at the end of 2023. Robust shrinkage's maximum drawdown is misprinted in the source table (it repeats the Sortino figure), so it is shown as unavailable rather than guessed."
        />

        <h2>Reading it honestly</h2>
        <p>
          The genetic algorithm produced the best risk-adjusted return, with a Sharpe of 2.20 and a
          Sortino of 3.42. Robust shrinkage and Markowitz earned slightly more in absolute terms but
          took more volatility to do it, so they finish behind on both ratios.
        </p>
        <p>
          The more interesting row is risk parity. It earned less than half what the top three earned,
          yet held the smallest maximum drawdown of the group at 5.3%. For a mandate judged on the
          worst month rather than the best year, that is the portfolio you want, and a table sorted by
          Sharpe alone would hide it.
        </p>

        <Callout label="The caveat that matters">
          <p>
            A single twelve-month test window on five large-cap US stocks, in a year those stocks did
            well, is one draw from a distribution. A 2.20 Sharpe is not a forecast. The defensible
            claim is narrower: on this window, methods that avoid trusting the historical covariance
            matrix outperformed methods built on top of it.
          </p>
        </Callout>

        <h2>Training window, for comparison</h2>
        <MetricTable
          columns={[
            { key: "strategy", label: "Method" },
            { key: "ret", label: "Annual return", align: "right" },
            { key: "vol", label: "Volatility", align: "right" },
            { key: "sharpe", label: "Sharpe", align: "right" },
          ]}
          rows={trainRows}
          highlight={(r) => r.strategy === "Genetic Algorithm"}
          caption="Fitted on 2016–2023. Note how little separates the top three, and how differently they then behaved out of sample."
        />

        <Callout label="Credit">
          <p>
            This was a two-person project. The portfolio optimisation described on this page is my
            section of the report. The Bayesian network models and the genetic-algorithm factor
            selection covered elsewhere in the same report were built by{" "}
            <strong>Avishkar Sanjay Potale</strong>.
          </p>
        </Callout>
      </Prose>

      <ProjectNav slug={project.slug} />
    </>
  )
}
