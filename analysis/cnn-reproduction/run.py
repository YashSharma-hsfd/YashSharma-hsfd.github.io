"""Replay the coursework notebook and compare two feature sets on its original holdout."""

import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import platform
import re
import zipfile


os.environ.update(
    CUDA_VISIBLE_DEVICES="-1",
    MPLBACKEND="Agg",
    TF_CPP_MIN_LOG_LEVEL="2",
    TF_DETERMINISTIC_OPS="1",
    TF_NUM_INTRAOP_THREADS="4",
    TF_NUM_INTEROP_THREADS="2",
    OMP_NUM_THREADS="4",
)

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
import tensorflow as tf
from sklearn.preprocessing import StandardScaler


def bank_csv(archive_path):
    with zipfile.ZipFile(archive_path) as archive:
        if "bank-full.csv" in archive.namelist():
            return archive.read("bank-full.csv")
        with zipfile.ZipFile(io.BytesIO(archive.read("bank.zip"))) as nested_archive:
            return nested_archive.read("bank-full.csv")


def replay_notebook(notebook, csv_path, output_dir):
    namespace = {"display": print}
    sources = []
    for cell in notebook["cells"]:
        if cell["cell_type"] == "code":
            sources.append("".join(cell["source"]))

    def show():
        figure = plt.gcf()
        if any("SHAP waterfall" in axis.get_title(loc="left") for axis in figure.axes):
            figure.savefig(output_dir / "shap-waterfall.png", dpi=150, bbox_inches="tight")
        plt.close(figure)

    plt.show = show
    for index, source in enumerate(sources, start=1):
        source = source.replace("'/content/bank-full.csv'", repr(str(csv_path)))
        # Keras draws layer and shuffle seeds from Python, NumPy and TensorFlow.
        source = re.sub(
            r"tf\.random\.set_seed\(42\)\n\s*np\.random\.seed\(42\)",
            "tf.keras.utils.set_random_seed(42)",
            source,
        )
        source = source.replace("verbose=1", "verbose=0")
        print(f"Notebook code cell {index}/{len(sources)}", flush=True)
        exec(compile(source, f"coursework-cell-{index}", "exec"), namespace)
    return namespace, next(source for source in sources if "age_bins =" in source)


def paired_results(namespace, encoding_source):
    # Keep the coursework's cut points and give the edge bins open ends.
    # Learn which dummy columns exist from the training records alone.
    encoding_source = re.sub(
        r"df_transformed\['\w+'\]\.max\(\) \+ 1", "np.inf", encoding_source
    )
    encoding_source = re.sub(
        r"df_transformed\['\w+'\]\.min\(\)\s*-\s*1", "-np.inf", encoding_source
    )
    exec(encoding_source.split("dataframe_encod = pd.get_dummies", 1)[0], namespace)
    encoded = namespace["df_transformed"]
    train_index = namespace["X_train"].index
    test_index = namespace["X_test"].index
    train = pd.get_dummies(
        encoded.loc[train_index].drop(columns="y"), columns=namespace["onehot_cols"], dtype=int
    )
    test = pd.get_dummies(
        encoded.loc[test_index].drop(columns="y"), columns=namespace["onehot_cols"], dtype=int
    ).reindex(columns=train.columns, fill_value=0)
    y_train = namespace["y_train"].to_numpy()
    y_test = namespace["y_test"].to_numpy()
    np.testing.assert_array_equal(y_train, encoded.loc[train_index, "y"].to_numpy())
    np.testing.assert_array_equal(y_test, encoded.loc[test_index, "y"].to_numpy())
    assert train_index.intersection(test_index).empty

    results = []
    for features, columns in (
        ("With call duration", train.columns),
        ("Without call duration", train.columns.drop("duration_cat")),
    ):
        scaler = StandardScaler()
        train_scaled = scaler.fit_transform(train[columns])
        test_scaled = scaler.transform(test[columns])
        holdout = test_scaled[..., np.newaxis]
        for sampling in ("Baseline", "SMOTE"):
            print(f"Matched holdout: {features}, {sampling}", flush=True)
            samples, labels = train_scaled, y_train
            if sampling == "SMOTE":
                samples, labels = namespace["SMOTE"](random_state=0).fit_resample(samples, labels)
            model = namespace["build_cnn"](len(columns))
            model.fit(samples[..., np.newaxis], labels, epochs=20, batch_size=32, verbose=0)
            probabilities = model.predict(holdout, verbose=0).ravel()
            results.append({
                "features": features,
                "encoded_feature_count": len(columns),
                "sampling": sampling,
                **namespace["compute_metrics"](y_test, probabilities),
            })
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("notebook", type=Path)
    parser.add_argument("uci_archive", type=Path)
    parser.add_argument("output_dir", type=Path)
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    notebook_bytes = args.notebook.read_bytes()
    dataset_bytes = bank_csv(args.uci_archive)
    csv_path = args.output_dir / "bank-full.csv"
    csv_path.write_bytes(dataset_bytes)
    namespace, encoding_source = replay_notebook(
        json.loads(notebook_bytes), csv_path, args.output_dir
    )

    # Evaluate the saved notebook's two tables from this single execution.
    original = namespace["metrics_df"]
    three_sets = namespace["cases_df"]
    replay_holdout = three_sets.loc[three_sets["Case"] == namespace["CASES"][0]]
    for _, row in replay_holdout.iterrows():
        np.testing.assert_allclose(
            row[original.columns].astype(float),
            original.loc[row["Technique"]],
            rtol=0,
            atol=1e-8,
        )

    test_index = namespace["X_test"].index.to_numpy(dtype="<i8")
    y_test = namespace["y_test"]
    results = {
        "python": platform.python_version(),
        "platform": platform.system(),
        "notebook_sha256": hashlib.sha256(notebook_bytes).hexdigest(),
        "dataset_sha256": hashlib.sha256(dataset_bytes).hexdigest(),
        "holdout_indices_sha256": hashlib.sha256(test_index.tobytes()).hexdigest(),
        "holdout_size": len(y_test),
        "holdout_positive": int(y_test.sum()),
        "early_stopped_baseline": {
            "F1 Score": namespace["f1"],
            "AUC": namespace["auc"],
        },
        "notebook_three_test_sets": three_sets.to_dict(orient="records"),
        "shap": {
            "highest_score": float(namespace["proba_shap"][namespace["i_pos"]]),
            "background_score": namespace["base_value"],
            "duration_mean_absolute": float(namespace["importance"]["duration_cat"]),
            "duration_rank": int(namespace["importance"].sort_values(ascending=False).index.get_loc("duration_cat") + 1),
            "duration_example_contribution": float(
                namespace["shap_values"][namespace["i_pos"], namespace["feature_names"].index("duration_cat")]
            ),
        },
    }
    results["matched_holdout"] = paired_results(namespace, encoding_source)
    destination = args.output_dir / "results.json"
    destination.write_text(json.dumps(results, indent=2, allow_nan=False) + "\n", encoding="utf-8")
    print(f"Verified results written to {destination}", flush=True)


if __name__ == "__main__":
    main()
