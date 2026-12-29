# MHRP specialist-agent workflow

`mhrp_graph.py` provides a LangGraph state-machine scaffold for six bounded roles:

1. Data steward — provenance, units, schema and spatial/temporal coverage.
2. Hazard modeller — physics/statistical simulation with explicit assumptions.
3. Uncertainty analyst — calibration, coverage and proper scoring rules.
4. Cascade analyst — dependency graph and propagation checks.
5. Portfolio optimiser — Pareto and constrained decision portfolio.
6. Decision auditor — constraints, thresholds, traceability and residual risk.

The graph requires the caller to inject all six handlers. It has no embedded model, API token, external write action or silent no-op. Each handler must return a dictionary with evidence, model/version identifiers, assumptions, warnings and validation status.

The final gate returns `awaiting_human_approval` unless the caller explicitly supplies `human_approval=True`. This is a workflow flag, not proof that a real-world authority has approved an action. External actions and operational deployment require a separate permissioned integration and human review.

Install the optional package from `requirements-agents.txt`. Model providers, Hugging Face model IDs and credentials are intentionally not hard-coded; choose them only after model-card, license, privacy, security and task validation.
