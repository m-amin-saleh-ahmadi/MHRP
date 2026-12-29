"""Audited, manifest-driven dataset intake for Hugging Face and Kaggle.

Downloads are opt-in per manifest entry. Hugging Face revisions must be pinned
to a 40-character commit. Kaggle dataset handles must include an explicit
numeric version (owner/dataset/version). No model code is executed.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


REQUIRED_REVIEW = (
    "license",
    "citation",
    "geographic_coverage",
    "temporal_coverage",
    "units",
)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def validate_entry(entry: dict[str, Any]) -> None:
    if entry.get("approved") is not True:
        raise ValueError("Dataset entry requires explicit approved: true")
    for key in REQUIRED_REVIEW:
        if not str(entry.get(key, "")).strip():
            raise ValueError(f"Dataset entry requires reviewed field: {key}")

    provider = entry.get("provider")
    if provider == "huggingface":
        if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", str(entry.get("repo_id", ""))):
            raise ValueError("Hugging Face repo_id must be owner/name")
        if not re.fullmatch(r"[0-9a-fA-F]{40}", str(entry.get("revision", ""))):
            raise ValueError("Hugging Face revision must be a 40-character commit SHA")
        if entry.get("repo_type", "dataset") != "dataset":
            raise ValueError("Only dataset repositories are accepted by this intake tool")
    elif provider == "kaggle":
        if not re.fullmatch(r"[A-Za-z0-9_-]+/[A-Za-z0-9_-]+/[1-9][0-9]*", str(entry.get("dataset_id", ""))):
            raise ValueError("Kaggle dataset_id must be owner/name/numeric-version")
    else:
        raise ValueError("provider must be 'huggingface' or 'kaggle'")


def download_entry(entry: dict[str, Any], root: Path) -> dict[str, Any]:
    validate_entry(entry)
    slug = re.sub(r"[^A-Za-z0-9_.-]+", "_", entry.get("name", entry.get("repo_id", entry.get("dataset_id", "dataset"))))
    target = root / slug
    target.mkdir(parents=True, exist_ok=True)

    if entry["provider"] == "huggingface":
        try:
            from huggingface_hub import snapshot_download
        except ImportError as exc:
            raise RuntimeError("Install research/data/requirements-data.txt") from exc
        local_path = Path(snapshot_download(
            repo_id=entry["repo_id"],
            repo_type="dataset",
            revision=entry["revision"],
            allow_patterns=entry.get("allow_patterns") or None,
            local_dir=str(target),
        ))
        source_revision = entry["revision"].lower()
    else:
        # Official Kaggle CLI accepts owner/dataset/version as the dataset handle.
        command = [
            "kaggle", "datasets", "download", "-d", entry["dataset_id"],
            "-p", str(target), "--unzip",
        ]
        subprocess.run(command, check=True, text=True)
        local_path = target
        source_revision = entry["dataset_id"].rsplit("/", 1)[-1]

    files = []
    for path in sorted(local_path.rglob("*")):
        if path.is_file() and path.name != "provenance.json":
            files.append({
                "path": str(path.relative_to(local_path)),
                "size_bytes": path.stat().st_size,
                "sha256": sha256_file(path),
            })
    if not files:
        raise RuntimeError("Download produced no files; refusing to create an empty dataset record")

    record = {
        "schema_version": "1.0.0",
        "name": entry.get("name", slug),
        "provider": entry["provider"],
        "source_id": entry.get("repo_id", entry.get("dataset_id")),
        "source_revision": source_revision,
        "license": entry["license"],
        "citation": entry["citation"],
        "geographic_coverage": entry["geographic_coverage"],
        "temporal_coverage": entry["temporal_coverage"],
        "units": entry["units"],
        "downloaded_at_utc": datetime.now(timezone.utc).isoformat(),
        "files": files,
        "training_authorized": False,
        "note": "Download provenance only. Training requires separate schema, bias, leakage and domain-validation review.",
    }
    (target / "provenance.json").write_text(
        json.dumps(record, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    return record


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--manifest", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, default=Path("data/external"))
    args = parser.parse_args()
    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    entries = manifest.get("datasets")
    if not isinstance(entries, list) or not entries:
        parser.error("manifest must contain a non-empty datasets array")

    args.output_dir.mkdir(parents=True, exist_ok=True)
    records = [download_entry(entry, args.output_dir) for entry in entries]
    print(json.dumps(records, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
