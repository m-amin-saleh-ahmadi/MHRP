#!/usr/bin/env python3
"""Validate the MHRP descriptor in the static export artifact."""
import json
from pathlib import Path

path = Path("out/data/federation-node.json")
if not path.is_file():
    raise SystemExit(f"Missing static federation descriptor alias: {path}")
descriptor = json.loads(path.read_text(encoding="utf-8"))
assert descriptor.get("node_id") == "mhrp"
assert descriptor.get("repository") == "m-amin-saleh-ahmadi/MHRP"
assert descriptor.get("federation_contract", {}).get("contract_version") == "1.0.0"
print("MHRP federation descriptor exported and validated.")
