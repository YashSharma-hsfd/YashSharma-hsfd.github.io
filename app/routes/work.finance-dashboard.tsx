import type { Route } from "./+types/work.finance-dashboard"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { Callout } from "~/components/site/callout"
import { Figure, FigureGrid } from "~/components/site/figure"
import { LinkButton } from "~/components/site/link-button"
import { ProjectNav } from "~/components/site/project-nav"
import { projectBySlug } from "~/data/projects"
import { profile } from "~/data/profile"

const project = projectBySlug("finance-dashboard")

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${project.title} — ${profile.name}` },
    { name: "description", content: project.summary },
  ]
}

export default function FinanceDashboard() {
  return (
    <>
      <PageHeader
        back={{ to: "/#work", label: "Work" }}
        title={project.title}
        summary={project.summary}
        meta={[
          { label: "Type", value: "Streamlit application" },
          { label: "Universe", value: "AAPL · JPM · JNJ · XOM · PG", mono: true },
          { label: "Timeframes", value: "Daily to yearly, five levels" },
          { label: "Monte Carlo runs", value: "1,000 – 8,000", mono: true },
          { label: "CVaR confidence", value: "95%", mono: true },
          { label: "Stack", value: project.stack.join(" · ") },
        ]}
        actions={
          <>
            <LinkButton to="#" external variant="primary" disabled>
              Live demo, deploy to enable
            </LinkButton>
            <LinkButton to={profile.links.github} icon="arrow">
              Source on GitHub
            </LinkButton>
          </>
        }
      />

      <Prose>
        <h2>Who it is for</h2>
        <p>
          Someone with intermediate financial knowledge who already knows what volatility and a
          Sharpe ratio are, but wants to interrogate a specific set of assets rather than read a
          textbook. An analyst comparing allocations, or a student trying to develop an intuition for
          why the efficient frontier bends the way it does.
        </p>

        <Figure
          src="/img/dashboard-overview.png"
          alt="Dashboard overview showing price time series with cumulative return overlay and selection controls."
          caption="The main view. Timeframe, tickers and date range are all live controls, and the available tickers change with the timeframe rather than offering dead options."
        />

        <h2>What it computes</h2>
        <p>
          The efficient frontier is approximated by Monte Carlo simulation, generating between one
          and eight thousand random weight combinations and computing the expected return and
          volatility of each. On top of that sit five optimisation objectives:
        </p>
        <ul>
          <li>
            <strong>Maximum Sharpe</strong>: the best risk-adjusted return available.
          </li>
          <li>
            <strong>Mean-variance</strong>: a utility function balancing return against variance, with
            an adjustable risk aversion.
          </li>
          <li>
            <strong>Minimum volatility</strong>: the least volatile portfolio, for a risk-averse
            mandate.
          </li>
          <li>
            <strong>Maximum return</strong>: the upper bound, useful mostly as a reference point.
          </li>
          <li>
            <strong>Minimum CVaR</strong>: minimising expected loss in the worst 5% of outcomes, using
            the empirical distribution rather than assuming normality.
          </li>
        </ul>

        <FigureGrid>
          <Figure
            src="/img/dashboard-frontier.png"
            alt="Efficient frontier scatter plot produced by Monte Carlo simulation."
            caption="The simulated cloud with the optimised portfolios marked on it."
          />
          <Figure
            src="/img/dashboard-weights.png"
            alt="Portfolio weight allocation view."
            caption="Allocations per objective, so you can see what each one actually bought."
          />
        </FigureGrid>

        <Figure
          src="/img/dashboard-risk.png"
          alt="Risk analytics view with rolling volatility and return distribution."
          caption="Risk analytics: rolling volatility over a configurable 5 to 60 day window, return distributions, and the skewness and kurtosis that tell you how badly a normality assumption would mislead you here."
        />

        <h2>Implementation notes</h2>
        <p>
          All of the portfolio mathematics is vectorised in NumPy, which is what makes eight thousand
          simulated portfolios feel instant rather than a progress bar. Data loading is cached, so
          switching timeframe re-renders without re-reading the CSVs. Charts are Plotly, which gives
          zoom, pan and hover inspection without custom code.
        </p>
        <p>
          You can also override the optimiser and set weights by hand, then compare your allocation
          against the optimised ones. That comparison is the part that teaches you the most.
        </p>

        <Callout label="Hosting this one">
          <p>
            Streamlit needs a Python process, so it cannot run on the static host serving this site.
            Deploy it free to <strong>Streamlit Community Cloud</strong> from the GitHub repository,
            then point the "Live demo" button at that URL. It is the one project here that a visitor
            can actually operate, which makes it worth the extra step.
          </p>
        </Callout>
      </Prose>

      <ProjectNav slug={project.slug} />
    </>
  )
}
