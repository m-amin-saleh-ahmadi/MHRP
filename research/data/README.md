# MHRP dataset intake

The intake command is manifest-driven and intentionally refuses unreviewed sources.

- Hugging Face: requires a dataset repository ID and immutable 40-character commit SHA. Uses `huggingface_hub.snapshot_download` with `repo_type="dataset"`.
- Kaggle: requires an explicit numeric dataset version in `owner/dataset/version`; the Kaggle CLI is invoked only after explicit approval and must be authenticated outside this repository.
- Both sources require an explicit license, citation, geographic coverage, temporal coverage and units declaration.
- Every downloaded file receives a SHA-256 digest in `provenance.json`.
- Downloads are never automatically added to Git, used for training, or treated as scientifically validated.

Install optional dependencies with `pip install -r research/data/requirements-data.txt`.

Example manifest template (replace every placeholder with reviewed source metadata):

```json
{
  "datasets": [
    {
      "name": "reviewed-flood-observations",
      "provider": "huggingface",
      "repo_id": "OWNER/DATASET",
      "repo_type": "dataset",
      "revision": "0123456789abcdef0123456789abcdef01234567",
      "license": "SPDX identifier verified from dataset card",
      "citation": "Dataset citation copied from its card",
      "geographic_coverage": "verified geographic extent",
      "temporal_coverage": "verified date range",
      "units": "verified field units and CRS",
      "approved": false
    },
    {
      "name": "reviewed-kaggle-flood-data",
      "provider": "kaggle",
      "dataset_id": "OWNER/DATASET/3",
      "license": "verified license",
      "citation": "dataset citation",
      "geographic_coverage": "verified geographic extent",
      "temporal_coverage": "verified date range",
      "units": "verified field units and CRS",
      "approved": false
    }
  ]
}
```

Set `approved` to true only after checking the actual dataset card/terms. Never commit credentials or raw datasets. A successful download is not permission to train a model; data quality, leakage, bias, temporal/spatial split and domain suitability must be checked first.
