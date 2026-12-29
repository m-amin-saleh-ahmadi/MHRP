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
- `research/pinn/requirements-tensorflow-pinn.txt`: isolated TensorFlow + DeepXDE environment.
- `research/integrations/catalog.json`: machine-readable source and module registry.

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

Kaggle downloads require user-provided account credentials/API access. No credential is embedded in this repository. Large datasets and model weights must not be committed to Git; use a documented external object store or reproducible download manifest.

## Agent architecture

Agents are proposed as bounded specialists, not autonomous decision-makers:
- Data steward: validates provenance, schema, units and spatial/temporal coverage.
- Hazard modeller: invokes the selected physical/statistical model and records assumptions.
- Uncertainty analyst: evaluates calibration, interval coverage and proper scoring rules.
- Cascade analyst: checks dependency graph and propagation assumptions.
- Portfolio optimiser: evaluates Pareto-efficient options under budget and equity constraints.
- Evidence analyst: retrieves source passages and attaches citations.
- Decision auditor: checks thresholds, constraints, approvals and residual risk.

Every agent must emit a typed result, source references, model/version identifiers, assumptions, warnings and validation status. Human approval is required before external actions or policy recommendations are operationalised.

## Validation boundary

The new DeepXDE module is a configurable scaffold. It has not been trained on the user's river observations, calibrated against HEC-RAS or gauging data, or validated out of sample. Its default upstream-discharge/downstream-depth boundary template must be adapted to each reach. TensorFlow support is implemented at source level, but successful training on a supported TensorFlow runtime remains a separate validation gate.

See the main architecture at [MHRP singular risk engine](https://m-amin-saleh-ahmadi.github.io/MHRP/singular-risk-engine/).
