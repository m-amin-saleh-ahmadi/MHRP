# MHRP open research ecosystem

This catalogue separates **implemented scaffolds** from **reviewed candidates**. A URL in the catalogue is a source to evaluate, not a claim that its package, model, agent, or dataset has already been installed or validated.

## Why TensorFlow and PyTorch?

The existing direct Saint-Venant PINN is a PyTorch research scaffold. That was a reasonable first implementation because PyTorch is a strong fit for custom autograd research and the NVIDIA PhysicsNeMo ecosystem is PyTorch-based. It was not a reason to exclude TensorFlow.

MHRP now adds a DeepXDE implementation whose backend can be selected before import:

- TensorFlow: `DDE_BACKEND=tensorflow`
- PyTorch: `DDE_BACKEND=pytorch`

DeepXDE supports multiple tensor backends, so the PDE definition and boundary-condition setup can be compared without maintaining two unrelated mathematical implementations. The direct PyTorch implementation remains a baseline. PhysicsNeMo is catalogued for later operator-learning and physics-AI work; it is not forced into the current 1D reach model.

## Current implementation

- `research/pinn/shallow_water_1d.py`: existing direct PyTorch scaffold.
- `research/pinn/deepxde_shallow_water_1d.py`: backend-selectable DeepXDE Saint-Venant PINN scaffold.
- `research/pinn/requirements-pinn.txt`: PyTorch environment.
- `research/pinn/requirements-tensorflow-pinn.txt`: isolated, pinned TensorFlow + DeepXDE environment.
- `research/pinn/requirements-jax-pinn.txt`: isolated JAX + DeepXDE environment.
- `research/pinn/benchmark_backends.py`: same analytical steady-flow benchmark for TensorFlow, PyTorch and JAX.
- `research/data/intake.py`: approved-manifest intake for immutable Hugging Face dataset revisions and versioned Kaggle datasets, with SHA-256 provenance.
- `research/data/dataset-catalog.json`: reviewed candidate sources and explicit geographic/licensing limitations.
- `research/models/model-catalog.json`: Hugging Face flood-segmentation model candidates, their task fit, licenses and checkpoint safety gates.
- `research/integrations/catalog.json`: machine-readable source and module registry.

Run the backend benchmark in separate environments (never install all tensor frameworks into the static Pages build):

```bash
DDE_BACKEND=tensorflow python -m research.pinn.benchmark_backends
DDE_BACKEND=pytorch python -m research.pinn.benchmark_backends
DDE_BACKEND=jax python -m research.pinn.benchmark_backends
```

GitHub Actions runs a CPU backend matrix and stores one JSON benchmark artifact per backend. Compare results only when hardware, Python, DeepXDE version, seed and benchmark parameters match.

Do not install both heavyweight tensor stacks into the GitHub Pages build. They belong in separate research environments or optional backend-specific containers.

## Module-to-library map

| MHRP branch | Candidate building blocks | Intended use |
|---|---|---|
| PINN / hydraulic physics | DeepXDE, PyTorch, TensorFlow, PhysicsNeMo | PDE-constrained forward/inverse models and surrogates |
| Statistical learning | scikit-learn, PyMC, ArviZ | baselines, Bayesian inference, diagnostics and calibration |
| GIS / exposure | GeoPandas, Rasterio, Xarray | spatial joins, raster processing and gridded data |
| Hydrology | pysheds, xarray | watershed and terrain preprocessing |
| Multi-hazard impact | CLIMADA | probabilistic impact and loss modelling |
| Cascades / infrastructure | NetworkX | dependency graphs and cascade propagation |
| Multi-objective decisions | pymoo | Pareto portfolios and constrained optimisation |
| Image interpretation | SAM 2 | segmentation baseline, followed by domain-specific validation |
| Evidence and standards | Haystack | retrieval over licensed documents and citations |
| Agent orchestration | LangGraph, smolagents | controlled specialist workflows with audit trails |

## Dataset and model intake

Hugging Face, Kaggle and GitHub are discovery and distribution sources, not blanket training permissions.

Before importing an asset, record:
1. immutable source identifier and revision/commit;
2. dataset/model card, author and citation;
3. code, weights and dataset licenses separately;
4. geographic footprint, dates, resolution, units and missingness;
5. provenance, collection method and known bias;
6. checksum and schema validation;
7. train/validation/test split strategy and leakage checks;
8. security scan and dependency pinning.

The first discovery pass identified concrete flood/hydrology candidates in `research/data/dataset-catalog.json`: RSI-benchmark-hydro (CC-BY-4.0, 10 US catchments), LarNO urban flood data (MIT, simulated depth fields), WorldFloods (CC-BY-NC-4.0, optical flood masks), GPM IMERG India precipitation (CC-BY-4.0), Inunda flood simulation assets (MIT), and Kaggle UrbanFloodBench (competition terms). These are candidates, not downloaded or approved training corpora. Their geography and licensing restrictions are recorded.

The model discovery pass also identified IBM/NASA Prithvi-EO-1.0 Sen1Floods11, Blue Marble Flood, FloodDuo and the chrimerss flood-foundation checkpoints. Their roles and safety gates are in `research/models/model-catalog.json`. Some checkpoints use pickle-based formats; do not load them in a privileged or production environment before security review. A flood segmentation model trained on US or other regions is not automatically calibrated for Iran.

Kaggle downloads require user-provided account credentials/API access and explicit dataset-version handles. No credential is embedded in this repository. Large datasets and model weights must not be committed to Git; use a documented external object store or reproducible download manifest. Hugging Face intake requires an immutable 40-character commit SHA, not a moving `main` branch.

## Agent architecture

Agents are proposed as bounded specialists, not autonomous decision-makers:
- Data steward: validates provenance, schema, units and spatial/temporal coverage.
- Hazard modeller: invokes the selected physical/statistical model and records assumptions.
- Uncertainty analyst: evaluates calibration, interval coverage and proper scoring rules.
- Cascade analyst: checks dependency graph and propagation assumptions.
- Portfolio optimiser: evaluates Pareto-efficient options under budget and equity constraints.
- Evidence analyst: retrieves source passages and attaches citations.
- Decision auditor: checks thresholds, constraints, approvals and residual risk.

The graph enforces a result contract for every specialist: evidence references, model version, assumptions, warnings and one of `validated`, `screening_only` or `not_validated`. The final node remains blocked pending explicit human approval. LangGraph is exercised in CI with synthetic handlers; no external LLM provider or API credential is hard-coded.

Every agent must emit a typed result, source references, model/version identifiers, assumptions, warnings and validation status. Human approval is required before external actions or policy recommendations are operationalised.

## Validation boundary

The new DeepXDE module is a configurable scaffold. It has not been trained on the user's river observations, calibrated against HEC-RAS or gauging data, or validated out of sample. Its default upstream-discharge/downstream-depth boundary template must be adapted to each reach. TensorFlow, PyTorch and JAX are exercised through the same DeepXDE steady uniform-flow benchmark in CI. This checks backend loading, training execution, finite loss, positive depth and numerical error on a simple analytical state; it does not rank production performance and is not dynamic flood validation. The full PINN remains untrained on the user's own river observations and uncalibrated against HEC-RAS or gauge records.

See the main architecture at [MHRP singular risk engine](https://m-amin-saleh-ahmadi.github.io/MHRP/singular-risk-engine/).
