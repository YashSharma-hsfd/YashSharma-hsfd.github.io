import type { Route } from "./+types/work.laser-correction"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { MetricTable } from "~/components/site/metric-table"
import { Callout } from "~/components/site/callout"
import { Figure, FigureGrid } from "~/components/site/figure"
import { LinkButton } from "~/components/site/link-button"
import { ProjectNav } from "~/components/site/project-nav"
import { projectBySlug } from "~/data/projects"
import { profile } from "~/data/profile"

const project = projectBySlug("laser-correction")

export function meta(_: Route.MetaArgs) {
  return [
    { title: `${project.title} — ${profile.name}` },
    { name: "description", content: project.summary },
  ]
}

const families = [
  { family: "PCA", orders: "~500", ncv: "Yes", approach: "OLS, per resistance group", r2: "0.22" },
  { family: "PCS", orders: "~600", ncv: "Yes", approach: "Ridge, pooled with family dummies", r2: "0.04" },
  { family: "PCK", orders: "64", ncv: "No, fixed", approach: "Within-group deviation", r2: "0.14" },
  { family: "PCF", orders: "2", ncv: "—", approach: "Excluded", r2: "—" },
]

export default function LaserCorrection() {
  return (
    <>
      <PageHeader
        back={{ to: "/#work", label: "Work" }}
        title={project.title}
        summary={project.summary}
        meta={[
          { label: "Context", value: "Hochschule Fulda team project, five people" },
          { label: "Delivered", value: "July 2026", mono: true },
          { label: "Source tables joined", value: "6", mono: true },
          { label: "Production orders", value: "~1,200", mono: true },
          { label: "Features after selection", value: "36 → 14", mono: true },
          { label: "Stack", value: project.stack.join(" · ") },
        ]}
        actions={
          <>
            <LinkButton to="#findings" variant="primary" external>
              Jump to findings
            </LinkButton>
          </>
        }
      />

      <Prose>
        <h2>The problem</h2>
        <p>
          In sensor production, a laser trims a resistive element until it reads close to a target
          resistance. How far it trims is governed by the <strong>Nominal Correction Value</strong>,
          the NCV, which an operator sets before the batch runs. After production, every sensor is
          measured at the Selection stage, which reveals where the batch actually landed relative to
          target. The operator then nudges the NCV for the next batch based on experience.
        </p>
        <p>
          That loop works, but it is subjective, inconsistent between operators, and impossible to
          scale or audit. The project's question was narrow and testable: given everything known{" "}
          <em>before</em> the laser fires, can we predict how far the next batch will drift, and
          recommend the NCV that cancels it out?
        </p>

        <h2>Building the dataset</h2>
        <p>
          Production data lived across six tables, one per process stage: the production order,
          substrate preparation, sputter deposition, screen printing, laser trimming and Selection.
          Raw exports went into Supabase, where a SQL pipeline joined them at order granularity,
          collapsing many substrate rows into one record per order.
        </p>
        <p>
          Every dataset was versioned with DVC against Azure Blob Storage, with the pointer files
          committed to Git. That means a result and the exact data snapshot that produced it stay
          tied together: <code>git pull</code> then <code>dvc pull</code> reproduces any run.
          Experiments were logged to MLflow, and the MLflow store itself was versioned by DVC, so the
          whole team saw each other's runs rather than each keeping a private notebook.
        </p>

        <h2>The leakage trap</h2>
        <p>
          The first models looked extraordinary. R² approached 1.0. They were also worthless: the
          feature set still contained post-process measurements. Columns like the normal measurement
          median correlate with the target at r&nbsp;=&nbsp;1.0 for the simple reason that they{" "}
          <em>are</em> the target, recorded at a different stage.
        </p>
        <p>
          Stripping the leakage cluster removed roughly sixty columns, including second-trim outcomes,
          post-trim medians and yields, sensor counts, and one column that turned out to be a 99.6%
          duplicate of the NCV itself. Operator names were dropped separately as personal data.
        </p>

        <Figure
          src="/img/laser-corr-target.png"
          alt="Bar chart of each feature's correlation with the target resistance deviation, with the strongest legitimate pre-trim drivers highlighted."
          caption="Correlation of each surviving feature with the target. Once leakage is gone, the strongest legitimate signals are the sputter layer thickness and the screen printing temperature, and none of them are strong."
        />

        <FigureGrid>
          <Figure
            src="/img/laser-vif.png"
            alt="Variance inflation factor chart showing redundant feature pairs."
            caption="VIF flagged near-duplicate readings. The R20 measurements track their R0 twins almost exactly, so they went."
          />
          <Figure
            src="/img/laser-missingness.png"
            alt="Missingness chart across candidate columns."
            caption="Missingness ruled out whole blocks: some process readings are 94% empty. Imputing those would be inventing data."
          />
        </FigureGrid>

        <h2>Modelling</h2>
        <p>
          Each sensor family got its own treatment, because their NCV distributions are not
          comparable. The largest family, PCS, was modelled with a Ridge regression pooled across
          product families, using family indicator variables and a flag marking a sputter machine
          change partway through the record.
        </p>
        <p>
          Three engineered features carry the feedback loop: the previous order's reading, its
          velocity (the difference between the last two), and a three-order rolling mean. The NCV
          stays in the model as a free input, which is the whole trick.
        </p>

        <Callout label="The inversion">
          <p>
            The model is linear, so shifting the correction dial by Δ moves the predicted deviation by{" "}
            <code>coef_NCV · Δ</code>. Setting the total to zero and solving gives{" "}
            <code>ΔNCV = − R0_pred / coef_NCV</code>, the exact closed-form minimum, no iterative
            search required. A forward model, run backwards, becomes a recommendation.
          </p>
        </Callout>

        <MetricTable
          columns={[
            { key: "family", label: "Family" },
            { key: "orders", label: "Orders", align: "right" },
            { key: "ncv", label: "NCV varies?" },
            { key: "approach", label: "Approach" },
            { key: "r2", label: "Best test R²", align: "right" },
          ]}
          rows={families}
          caption="Cross-sensor comparison. PCF was excluded outright: two production orders, and every candidate target column 100% empty."
        />

        <h2 id="findings">What we actually found</h2>
        <p>
          The deviation is not predictable. Even in-sample the PCS fit is weak (train
          R²&nbsp;≈&nbsp;0.04), and the model does not beat a naive "assume no change" baseline: mean
          absolute error 0.110 against the baseline's 0.094. ElasticNet did worse. This is not a
          tuning failure.
        </p>

        <Figure
          src="/img/laser-model-vs-baseline.png"
          alt="Chart comparing model error against the persistence baseline, with the baseline lower."
          caption="The model against the persistence baseline across five folds. The baseline wins. Reporting this honestly was more useful than a tuned number would have been."
        />

        <p>
          It makes physical sense. The operator's correction has <em>already removed</em> the
          predictable part of the signal. What remains in the reading afterwards is process noise,
          and there is no structure left in it to learn.
        </p>
        <p>
          One usable result did survive. The NCV coefficient is statistically significant
          (p&nbsp;=&nbsp;0.018) and consistently positive, around +0.50 on the final feature set. So
          the direction of the lever is reliable even when the magnitude of the drift is not
          forecastable, and the model can still tell an operator which way to move.
        </p>
        <p>
          For the smallest family, PCK, stability selection across 200 bootstrap resamples identified
          two robust drivers: the temperature coefficient, chosen in 100% of resamples, and the laser
          recipe version, chosen in 99%. Those are genuine drivers rather than artefacts of a single
          fit.
        </p>

        <Callout label="What would move the needle">
          <p>
            With test R² this low, the model cannot set the correction on its own. Roughly 40% of the
            dataset is empty across the files we used, so the higher-value work is better data
            collection, and imputing the physics-derived quantities with physics rather than column
            means.
          </p>
        </Callout>

        <h2>Governance</h2>
        <p>
          Because the output would influence a physical manufacturing process, the system meets the
          regulatory definition of an AI system, and the team assessed it as Provider under the EU AI
          Act. It does not fall into the Annex I high-risk categories. We also mapped the project
          against the five values of VDE SPEC 90012, transparency, accountability, privacy, fairness
          and reliability, including an explicit account of where it falls short.
        </p>

        <h2>My part</h2>
        <p>
          In a team of five, I owned the <strong>PCA sensor family</strong> end to end: from the
          raw substrate rows to the recommendation. That meant collapsing roughly 18,800 substrate
          records into about 500 production orders, cutting 266 columns to around 30 once the
          post-process leakage was stripped, and splitting the family into its three resistance
          groups (100, 500 and 1000 Ω) because their correction distributions are not comparable.
        </p>
        <p>
          Each group got its own OLS model on the deviation between measured and target resistance,
          with the NCV left in as a free input so the fit could be inverse-solved for the correction
          that drives predicted deviation to zero. I validated that by solving for the NCV on
          held-out orders and comparing against what the operator had actually set: for the 500 Ω
          group the solved corrections averaged 0.0152 against an actual 0.0170, close enough to be
          useful, on 25 test rows, which is too few to trust.
        </p>
        <p>
          The honest result for my family was mixed. The 500 Ω group reached a test R² of 0.22, the
          100 Ω group had plenty of data but little signal, and the 1000 Ω group came out negative,
          meaning the model did worse than guessing the mean. I wrote that up as such, with the
          recommendation that the screen printing variables, which were too sparse to use, are
          where the missing signal most likely lives.
        </p>
      </Prose>

      <ProjectNav slug={project.slug} />
    </>
  )
}
