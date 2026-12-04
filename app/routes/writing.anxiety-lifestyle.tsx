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
        "A short analysis of a wellbeing dataset covering 11,000 people: what sleep and caffeine actually predict, and what they do not.",
    },
  ]
}

const correlations = [
  { pair: "Anxiety level → wellness score", r: "−0.83" },
  { pair: "Stress level → wellness score", r: "−0.69" },
  { pair: "Stress level → anxiety level", r: "+0.67" },
  { pair: "Therapy sessions per month → anxiety level", r: "+0.52" },
  { pair: "Caffeine dosage per day → wellness score", r: "−0.52" },
  { pair: "Sleep hours → wellness score", r: "+0.50" },
  { pair: "Sleep hours → anxiety level", r: "−0.49" },
]

const sleepBands = [
  { band: "Very low, ≤ 5 h", anxiety: "7.14", stress: "7.75" },
  { band: "Low, 5–6 h", anxiety: "4.27", stress: "5.89" },
  { band: "Moderate, 6–7 h", anxiety: "3.50", stress: "5.51" },
  { band: "High, > 7 h", anxiety: "3.24", stress: "5.59" },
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
        title="What 11,000 people can tell you about sleep, caffeine and anxiety"
        summary="Four questions written down before touching the data, so that the answers could disagree with me. Three of them behaved. One did not."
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
        <h2>The shape of the data</h2>
        <p>
          Eleven thousand people, aged 18 to 64, each with self-reported sleep, caffeine intake,
          physical activity, stress, anxiety and an overall wellness score, plus flags for smoking,
          medication, therapy attendance, family history and recent life events. Before any
          modelling, the variables were sorted by type, because the right correlation statistic
          depends on it: Pearson for the continuous pairs, point-biserial where one side is a yes/no
          flag, and chi-square for two categoricals.
        </p>

        <Figure
          src="/img/anxiety-overview.png"
          alt="Nine-panel overview: correlation heatmap of all numerical variables, distributions of anxiety and wellness, and scatter plots of sleep, caffeine and stress against anxiety."
          caption="The first look. Anxiety is right-skewed with a long tail at 8 to 10, wellness is roughly normal around 5, and the sleep-against-anxiety scatter already shows the slope that the rest of the analysis quantifies."
        />

        <p>
          The correlation matrix tells most of the story on its own. Anxiety and the wellness
          score move together at −0.83, which is strong enough that the two are close to measuring
          opposite ends of the same thing. Stress and anxiety sit at 0.67. Sleep and wellness at
          0.50.
        </p>

        <MetricTable
          columns={[
            { key: "pair", label: "Pair" },
            { key: "r", label: "r", align: "right" },
          ]}
          rows={correlations}
          caption="Selected pairwise correlations, all significant at p < 0.001 on n = 11,000. Nothing here is causal; it is the map that decided which questions were worth regressing."
        />

        <h2>Q1 · Does more sleep mean less anxiety?</h2>
        <p>
          Expectation going in: yes. The data agrees, and it is the strongest lifestyle effect in the
          set. Sleep correlates with anxiety at −0.49, and a regression of anxiety on sleep duration
          accounts for <strong>24.4%</strong> of the variance in anxiety scores, with a coefficient of
          −0.85 per hour.
        </p>
        <p>
          In the units people actually think in: two extra hours of sleep is associated with an
          anxiety score lower by about <strong>1.71</strong>. Banding the sample by sleep makes the
          size of it plain.
        </p>

        <MetricTable
          columns={[
            { key: "band", label: "Sleep" },
            { key: "anxiety", label: "Mean anxiety", align: "right" },
            { key: "stress", label: "Mean stress", align: "right" },
          ]}
          rows={sleepBands}
          highlight={(r) => r.band.startsWith("Very low")}
          caption="Mean anxiety falls by more than half, 7.14 to 3.24, between the shortest and longest sleepers. Stress moves the same way but far less, which is its own small finding: sleep is much more tightly tied to anxiety than to stress here."
        />

        <h2>Q2 · Does caffeine make it worse?</h2>
        <p>
          Also yes, but considerably weaker than sleep. Caffeine correlates with anxiety at +0.35 and
          explains <strong>12.3%</strong> of the variance, about half of what sleep manages. Per 100mg
          of additional daily caffeine, roughly one strong cup, anxiety scores rise by about 0.51.
        </p>
        <p>
          The more useful result is the interaction. Caffeine barely matters for people who sleep
          well, and matters a great deal for people who do not.
        </p>

        <MetricTable
          columns={[
            { key: "combo", label: "Combination" },
            { key: "anxiety", label: "Mean anxiety", align: "right" },
          ]}
          rows={interaction}
          highlight={(r) => r.anxiety === "8.25"}
          caption="Mean anxiety by sleep and caffeine band. The same very high caffeine intake sits at 3.53 for long sleepers and 8.25 for short sleepers. If you are going to fix one thing, it is not the coffee."
        />

        <h2>Q3 · Do therapy and medication help?</h2>
        <p>This is the question the data cannot answer, and saying so is the correct result.</p>
        <p>
          Therapy sessions per month correlate <em>positively</em> with anxiety, at +0.52, and people
          on medication average 4.05 against 3.81 for people who are not. Read naively, that says
          treatment makes anxiety worse. What it actually reflects is that people with higher anxiety
          seek treatment, which is the reverse causal direction.
        </p>

        <Callout label="Why this stops here">
          <p>
            Estimating whether treatment helps requires either a randomised assignment or a causal
            design that handles selection into treatment. This dataset is cross-sectional and
            observational, with no baseline severity recorded before treatment started. No amount of
            additional regression fixes that. The honest output is the question, not an answer.
          </p>
        </Callout>

        <h2>Q4 · Who is anxious despite doing everything right?</h2>
        <p>
          The interesting one. Filtering for people with good sleep, low caffeine and regular physical
          activity still leaves <strong>303 people</strong>, about 38% of that group, reporting high
          anxiety. Lifestyle is not the whole story for them.
        </p>
        <p>
          What separates them is largely <strong>family history</strong>, present in 58% of the
          resistant group against 47% of the responsive one, and <strong>recent life events</strong>.
          Neither is a variable that sleep hygiene touches. For anyone tempted to read the first two
          findings as a prescription, this is the corrective: the lifestyle levers are real and they
          are also nowhere near sufficient.
        </p>

        <h2>A note on reading any of this</h2>
        <p>
          Every relationship above is observational and self-reported. "Two hours of sleep is
          associated with 1.71 less anxiety" is a statement about a regression line through a
          cross-section, not a promise about what happens if a given person sleeps longer tonight.
          Anxious people sleep badly, which is the same correlation running the other way, and this
          data cannot separate the two directions.
        </p>
        <p>
          An R² of 0.244 also means roughly three quarters of the variation in anxiety is explained by
          something other than sleep. Q4 is the part of the analysis that takes that seriously.
        </p>
      </Prose>
    </>
  )
}
