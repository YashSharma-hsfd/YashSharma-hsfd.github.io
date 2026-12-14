# Bank-marketing CNN rerun

This is the experiment behind the portfolio’s [CNN reproduction article](../../app/routes/writing.cnn-reproduction.tsx). It uses the original `Task4_Solution_YashSharma.ipynb` coursework file and the [UCI Bank Marketing download](https://archive.ics.uci.edu/dataset/222/bank%2Bmarketing). The raw notebook and data are separate inputs.

Run from the repository root with Python 3.12.2 on Windows. The lock file records the versions from the CPU environment used for the article.

```powershell
python -m venv node_modules/.cnn-rerun/venv
$cnnPython = "node_modules/.cnn-rerun/venv/Scripts/python.exe"
& $cnnPython -m pip install -r analysis/cnn-reproduction/requirements.txt
& $cnnPython -m pip check
curl.exe -fL -o node_modules/.cnn-rerun/bank.zip https://archive.ics.uci.edu/static/public/222/bank+marketing.zip
& $cnnPython analysis/cnn-reproduction/run.py "C:/path/to/Task4_Solution_YashSharma.ipynb" node_modules/.cnn-rerun/bank.zip node_modules/.cnn-rerun/output
```

The runner executes the notebook’s code cells in order and computes fresh scores. It sets all three Keras random seeds and verifies that the two notebook tables agree on the original test rows.

For the matched comparison, the runner uses the notebook’s stratified 80/20 split (seed 42) and its CNN architecture. Both variants use 20 epochs, batch size 32 and a 0.5 decision threshold. One-hot columns and scaling are fitted on training records. SMOTE is applied only to the training partition for the runs that use it. Both variants score the same original holdout rows.

The output contains the result tables, SHA-256 checksums for the inputs and the holdout index, and the regenerated SHAP waterfall. The results describe one historical split and one training seed.
