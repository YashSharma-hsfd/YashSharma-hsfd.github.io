import type { Route } from "./+types/writing.cnn-reproduction"
import { Figure } from "~/components/site/figure"
import { MetricTable } from "~/components/site/metric-table"
import { PageHeader } from "~/components/site/page-header"
import { Prose } from "~/components/site/prose"
import { profile } from "~/data/profile"
import results from "../../analysis/cnn-reproduction/results.json"

export function meta(_: Route.MetaArgs) {
  return [
    { title: `Reproducing a bank-marketing CNN — ${profile.name}` },
    {
      name: "description",
      content:
        "A clean rerun of a bank-marketing CNN, with a matched comparison of models trained with and without call duration.",
    },
  ]
}

const testLabels: Record<string, string> = {
  "Case 1: real-world": "Original holdout",
  "Case 2: balanced": "Balanced with SMOTE",
  "Case 3: stratified oversampled": "Resampled at original class ratio",
}

const smoteResults = results.notebook_three_test_sets
  .filter((row) => row.Technique === "SMOTE")
  .map((row) => ({
    test: testLabels[row.Case] ?? row.Case,
    positive: `${(100 * row["Positive rate"]).toFixed(1)}%`,
    precision: row.Precision.toFixed(3),
    recall: row.Recall.toFixed(3),
    f1: row["F1 Score"].toFixed(3),
  }))

const durationResults = results.matched_holdout.map((row) => ({
  features: row.features,
  sampling: row.sampling === "Baseline" ? "No resampling" : row.sampling,
  precision: row.Precision.toFixed(3),
  recall: row.Recall.toFixed(3),
  f1: row["F1 Score"].toFixed(3),
  auc: row.AUC.toFixed(3),
}))

export default function CnnReproduction() {
  return (
    <>
      <PageHeader
        back={{ to: "/writing", label: "All writing" }}
        title="Reproducing a bank-marketing CNN"
        summary="Removing call duration lowered the SMOTE-trained CNN’s F1 from 0.534 to 0.369 on the same 9,043 untouched records. Call duration is only known after the call."
        meta={[
          { label: "Context", value: "MSc Data Mining coursework" },
          { label: "Dataset", value: "45,211 records · 11.7% subscriptions", mono: true },
          { label: "Holdout", value: "9,043 records", mono: true },
          { label: "Tools", value: "TensorFlow, scikit-learn, imbalanced-learn, SHAP" },
        ]}
      />

      <Prose>
        <h2>Rebuilding the classifier</h2>
        <p>
          The task was to predict whether a client would subscribe to a term deposit after a bank
          marketing call. I focused on the one-dimensional CNN and class-balancing experiments
          from Nasir and co-authors' broader study. The notebook uses the 45,211-row{" "}
          <code>bank-full.csv</code> file, where 5,289 records are positive.{" "}
          <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0348767">
            Reference paper
          </a>
          {" · "}
          <a href="https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing">UCI Bank Marketing dataset</a>
        </p>
        <p>
          I grouped numeric inputs such as age and call duration into bands and one-hot encoded
          nominal categories. The CNN took 41 encoded features through a convolutional layer,
          max pooling and a dense layer to produce a subscription score. I used a stratified
          80/20 split and fitted the scaler on the training partition.
        </p>
        <p>
          The paper's Table 8 reports an F1 of 0.35 and a ROC-AUC of 0.90 for its unresampled CNN.
          My early-stopped notebook baseline recorded{" "}
          {results.early_stopped_baseline["F1 Score"].toFixed(3)} F1 and{" "}
          {results.early_stopped_baseline.AUC.toFixed(3)} ROC-AUC in the clean rerun. The paper
          describes a 70/15/15 train, validation and test split for its imbalanced setup. My run
          used different splits and an early-stopping rule.
        </p>

        <h2>Same holdout, with and without call duration</h2>
        <p>
          I trained fresh CNNs with the full feature set and with the duration feature removed.
          Both versions used the same training rows, architecture, seed and 20-epoch schedule.
          I fitted one-hot encoding and scaling on the training partition and ran the comparison
          with and without training-set SMOTE.
        </p>
        <MetricTable
          columns={[
            { key: "features", label: "Features" },
            { key: "sampling", label: "Training data" },
            { key: "precision", label: "Precision", align: "right" },
            { key: "recall", label: "Recall", align: "right" },
            { key: "f1", label: "F1", align: "right" },
            { key: "auc", label: "ROC-AUC", align: "right" },
          ]}
          rows={durationResults}
          caption="All four runs scored the same 9,043 untouched records, including 1,058 subscriptions. Classification metrics use a threshold of 0.5."
        />
        <p>
          Without duration, the SMOTE-trained model identified 37.3% of subscribers, down from
          72.3%. Its ROC-AUC fell from 0.886 to 0.715. The unresampled model also lost recall,
          from 41.1% to 19.9%. These comparisons use a single historical split.
          Evaluating a model for choosing whom to call would also require checking when the
          remaining fields become available and testing on a later campaign.
        </p>

        <h2>One model, three test sets</h2>
        <p>
          I trained separate CNNs using random oversampling, random undersampling, SMOTE, ADASYN
          and Borderline-SMOTE. For each trained model, I evaluated the same weights on the
          untouched holdout, a resampled test set with roughly equal class sizes, and a draw from
          that resampled pool that restored the original class ratio.
        </p>
        <MetricTable
          columns={[
            { key: "test", label: "Test set" },
            { key: "positive", label: "Positive share", align: "right" },
            { key: "precision", label: "Precision", align: "right" },
            { key: "recall", label: "Recall", align: "right" },
            { key: "f1", label: "F1", align: "right" },
          ]}
          rows={smoteResults}
          highlight={(row) => row.test === "Original holdout"}
          caption="The same SMOTE-trained CNN at a 0.5 classification threshold. All three rows come from the clean notebook rerun."
        />
        <p>
          The same SMOTE-trained CNN scored 0.534 F1 on the untouched holdout, 0.883 on the
          balanced test set and 0.624 on the resampled set with the original class ratio.
          The two resampled test sets included synthetic examples. The model weights stayed fixed
          across all three evaluations.
        </p>

        <h2>What SHAP revealed about call duration</h2>
        <p>
          Across 300 held-out examples, call duration ranked first by mean absolute SHAP value
          for the unresampled notebook baseline. For the highest-scored example in that sample
          ({results.shap.highest_score.toFixed(3)}), previous campaign success made the largest
          contribution and call duration had little influence.
        </p>
        <Figure
          src="/img/cnn-bank-marketing-shap.png"
          alt="SHAP waterfall showing how each feature contributes to the baseline CNN’s highest-scored example in the explanation sample."
          caption="The feature values printed on the left are scaled model inputs."
        />
        <p>
          The rerun used Python {results.python}, TensorFlow 2.19.1, Keras 3.9.2, scikit-learn
          1.6.1 and SHAP 0.47.2 in a pinned CPU environment.
        </p>
      </Prose>
    </>
  )
}
