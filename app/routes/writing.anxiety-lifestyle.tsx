import type { Route } from "./+types/writing.anxiety-lifestyle"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { MetricTable } from "~/components/site/metric-table"
import { Callout } from "~/components/site/callout"
import { Figure } from "~/components/site/figure"
import { LinkButton } from "~/components/site/link-button"
import { profile } from "~/data/profile"

export function meta(_: Route.MetaArgs) {
  return [
    { title: `Sleep, caffeine and anxiety — ${profile.name}` },
    {
      name: "description",
      content:
        "An analysis of 11,000 wellbeing records, comparing anxiety scores across sleep and caffeine groups and examining the limits of the treatment data.",
    },
  ]
}

const correlations = [
  { pair: "Anxiety level and wellness score", r: "−0.83" },
  { pair: "Stress level and wellness score", r: "−0.69" },
  { pair: "Stress level and anxiety level", r: "+0.67" },
  { pair: "Therapy sessions per month and anxiety level", r: "+0.52" },
  { pair: "Daily caffeine intake and wellness score", r: "−0.52" },
  { pair: "Sleep hours and wellness score", r: "+0.50" },
  { pair: "Sleep hours and anxiety level", r: "−0.49" },
]

const sleepBands = [
  { band: "≤ 5 h", anxiety: 7.14 },
  { band: "5–6 h", anxiety: 4.27 },
  { band: "6–9 h", anxiety: 3.41 },
  { band: "> 9 h", anxiety: 3.06 },
]

const interaction = [
  { combo: "Low sleep + very high caffeine", anxiety: "8.25" },
  { combo: "Low sleep + low caffeine", anxiety: "3.19" },
  { combo: "High sleep + very high caffeine", anxiety: "3.53" },
  { combo: "High sleep + low caffeine", anxiety: "3.04" },
]

export default function AnxietyLifestyle() {
  return (
    <>
      <PageHeader
        back={{ to: "/writing", label: "All writing" }}
        title="Sleep, caffeine and anxiety in 11,000 records"
        summary="Average anxiety was 7.14 out of 10 among those who slept five hours or less, versus 3.06 among those who slept more than nine hours. How much sleep contributed to that gap remains open."
        meta={[
          { label: "Sample", value: "11,000 individuals · 17 variables", mono: true },
          { label: "Age range", value: "18–64, mean 40.2", mono: true },
          { label: "Mean sleep", value: "6.65 h", mono: true },
          { label: "Mean anxiety", value: "3.93 / 10", mono: true },
          { label: "High anxiety (≥4)", value: "52.7%", mono: true },
          { label: "Method", value: "EDA, Pearson and point-biserial correlation, OLS" },
        ]}
        actions={
          <LinkButton to="/pdf/anxiety-lifestyle-analysis.pdf" icon="file">
            Slide deck (PDF)
          </LinkButton>
        }
      />

      <Prose>
        <figure
          aria-labelledby="sleep-chart-title"
          className="rounded-sm border bg-card px-4 py-4 sm:px-6 sm:py-5"
        >
          <figcaption id="sleep-chart-title" className="mb-4 text-sm font-medium">
            Mean anxiety score by hours of sleep
          </figcaption>
          <dl className="m-0 space-y-3">
            {sleepBands.map(({ band, anxiety }) => (
              <div key={band} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-3">
                <dt className="text-sm text-muted-foreground">{band}</dt>
                <dd className="m-0 grid grid-cols-[minmax(0,1fr)_5.25rem] items-center gap-3">
                  <div aria-hidden="true" className="h-2.5 rounded-sm bg-muted">
                    <div className="h-full rounded-sm bg-signal" style={{ width: `${anxiety * 10}%` }} />
                  </div>
                  <span className="text-right font-mono text-xs tnum">{anxiety.toFixed(2)} / 10</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted-foreground">
            Sleep bands and means are from slide 3. Group counts are unavailable.
          </p>
        </figure>

        <h2>The shape of the data</h2>
        <p>
          Eleven thousand people, aged 18 to 64, each with self-reported sleep, caffeine intake,
          physical activity, stress, anxiety and an overall wellness score, plus flags for smoking,
          medication, therapy attendance, family history and recent life events. Before any
          modelling, I used Pearson correlation for continuous pairs, point-biserial correlation
          where one variable was a yes/no flag, and chi-square tests for pairs of categorical
          variables. The original dataset source is undocumented in the available materials.
        </p>

        <Figure
          src="/img/anxiety-overview.png"
          alt="Nine-panel overview: correlation heatmap of all numerical variables, distributions of anxiety and wellness, and scatter plots of sleep, caffeine and stress against anxiety."
          caption="The first look. Anxiety is right-skewed with a long tail at 8 to 10, wellness is roughly normal around 5, and the sleep-against-anxiety scatter already shows the slope that the rest of the analysis quantifies."
        />

        <p>
          Anxiety and wellness scores have the strongest correlation among the pairs shown
          (r = −0.83). Stress and anxiety correlate at +0.67, and sleep and wellness at +0.50.
        </p>

        <MetricTable
          columns={[
            { key: "pair", label: "Pair" },
            { key: "r", label: "r", align: "right" },
          ]}
          rows={correlations}
          caption="Selected pairwise correlations (n = 11,000, p < 0.001 for each pair)."
        />

        <h2>Q1 · How do anxiety scores vary with sleep duration?</h2>
        <p>
          Sleep duration correlates with anxiety at −0.49. In a simple regression, sleep duration
          accounts for <strong>24.4%</strong> of the variation in anxiety scores. A two-hour
          difference in sleep corresponds to a <strong>1.71-point</strong> difference in fitted
          anxiety scores, with lower scores at longer sleep durations.
        </p>
        <p>
          The shortest and longest sleep groups differ by 4.08 points in mean anxiety. The
          difference in mean stress is smaller, from 7.75 to 5.52.
        </p>

        <h2>Q2 · How do anxiety scores vary with caffeine intake?</h2>
        <p>
          Daily caffeine intake correlates with anxiety at +0.35. In a separate regression, it
          accounts for <strong>12.3%</strong> of the variation in anxiety scores. A difference of
          100 mg per day corresponds to a 0.51-point higher fitted anxiety score.
        </p>
        <p>
          The gap in mean anxiety between the very-high- and low-caffeine groups was larger among
          shorter sleepers in this sample.
        </p>

        <MetricTable
          columns={[
            { key: "combo", label: "Combination" },
            { key: "anxiety", label: "Mean anxiety", align: "right" },
          ]}
          rows={interaction}
          highlight={(r) => r.anxiety === "8.25"}
          caption="Mean anxiety by sleep and caffeine group. The very-high-caffeine group averaged 8.25 among shorter sleepers and 3.53 among longer sleepers."
        />

        <h2>Q3 · Do therapy and medication help?</h2>
        <p>
          Therapy sessions per month correlate with anxiety at +0.52. Mean anxiety is 4.05 in the
          medication group and 3.81 in the group without medication. One possible explanation is
          that people with higher anxiety were more likely to seek or receive treatment.
        </p>

        <Callout label="Why this stops here">
          <p>
            The dataset captures a single point in time and lacks pre-treatment anxiety scores.
            Estimating the effect of treatment would require a study that accounts for how people
            enter treatment, such as a randomised trial.
          </p>
        </Callout>

        <h2>Q4 · How common was high anxiety in the selected lifestyle group?</h2>
        <p>
          Among people in the longer-sleep, low-caffeine and regular-activity group,{" "}
          <strong>303 people</strong> had an anxiety score of 4 or higher, about 38% of that group.
        </p>
        <p>
          Within that group, 58% of people with higher anxiety reported a family history, compared
          with 47% of those with lower anxiety. Recent life events were also more common among
          those with higher scores.
        </p>

        <h2>What this analysis can tell us</h2>
        <p>
          The comparisons are based on self-reported data collected at one point in time. Shorter
          sleep could contribute to higher anxiety, higher anxiety could affect sleep, or other
          factors could influence both. The sleep-only model leaves roughly three quarters of the
          variation in anxiety scores unaccounted for.
        </p>
      </Prose>
    </>
  )
}
