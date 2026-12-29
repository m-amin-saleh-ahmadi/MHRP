# MHRP Singular Risk Engine — Fractal Architecture & Scientific Contract

## Mission

Unify multi-hazard risk reduction, probabilistic futures, physics-informed/statistical learning, compound-hazard modelling, multi-objective optimisation and accountable implementation under one MHRP decision kernel. The engine is a federated architecture: specialist modules retain domain-specific models and evidence, while interoperable contracts enable reproducible hand-offs.

## Canonical entry points

- [Singular Risk Engine](https://m-amin-saleh-ahmadi.github.io/MHRP/singular-risk-engine/)
- [Probabilistic Futures & MCDA Lab](https://m-amin-saleh-ahmadi.github.io/MHRP/future-foresight/)
- [Structural Resilience & Multi-Hazard Fusion](https://m-amin-saleh-ahmadi.github.io/MHRP/structural-resilience/)
- [SDE structural engineering child module](https://m-amin-saleh-ahmadi.github.io/MHRP/sde/)
- [Methodology Lab](https://m-amin-saleh-ahmadi.github.io/MHRP/methodology-lab.html)
- [Advanced Resilience Lab](https://m-amin-saleh-ahmadi.github.io/MHRP/advanced-resilience-lab.html)
- [RiskChanges integration contract](./RISKCHANGES_MHRP_INTEGRATION.md)
- [Machine-readable module registry](../data/singular-risk-engine.json)

## Fractal / river architecture

```mermaid
flowchart TD
  A[Evidence roots: EO · GIS · sensors · assets · losses] --> B[Singular trunk: PINN + statistical learning]
  B --> C[Hazard river: physical models · exposure · vulnerability]
  C --> D1[Probabilistic futures tributaries]
  C --> D2[Compound and cascading networks]
  D1 --> E[Multi-objective intervention portfolios]
  D2 --> E
  E --> F1[Structural · SDE]
  E --> F2[Nature-based · watershed]
  E --> F3[Land use · relocation]
  E --> F4[Warning · lifelines · social protection]
  F1 --> G[Implementation capillaries: budgets · actors · triggers · KPIs]
  F2 --> G
  F3 --> G
  F4 --> G
  G --> H[Monitoring · forecast verification · residual risk]
  H --> B
```

1. **Roots — evidence acquisition:** satellite and aerial observations, GIS, terrain, hydrometeorology, seismic catalogues, climate projections, population, assets, infrastructure networks, field surveys, historical losses and recovery records.
2. **Trunk — PINN + statistical learning:** physics-informed operators, constrained data assimilation, statistical learning, Bayesian updating, uncertainty decomposition, calibration, validation, drift monitoring and model registry.
3. **Main river — hazard and system dynamics:** hazard intensity/frequency, exposure and vulnerability, compound events, conditional dependence, cascading infrastructure failures, temporal evolution and spatial propagation.
4. **Future tributaries — probabilistic foresight:** climate, environmental, socioeconomic, governance, technology and investment pathways; scenario ensembles; evidence likelihoods; posterior updates; adaptive pathways and decision trigger points.
5. **Branches — interventions:** structural and non-structural mitigation, ecosystem restoration, land-use, early warning, infrastructure redundancy, social protection, recovery, risk financing and governance.
6. **Capillaries — implementation:** project-level actions, responsible institutions, budget lines, sequencing, performance indicators, warning thresholds, maintenance and monitoring.
7. **Return flow — learning:** observed outcomes, forecast verification, loss data, residual risk, model recalibration, policy review and updated investment portfolios.

Every branch has one canonical owner, stable identifiers, versioned data contracts and direct route links. Cross-branch dependencies are edges, not duplicate ownership.

## Mathematical core

### Physics-informed learning

For a physical state u(x,t), parameters θ, governing operator N, observations D, initial conditions I and boundary conditions B:

`L(θ) = λd Ldata + λf ||N[uθ]||²Ω + λi Linitial + λb Lboundary + λc Lconstraints`

Loss terms must be dimensionally scaled, and collocation, initial and boundary conditions must match the governing physics. The current browser companion provides physics/ML inverse-variance fusion and continuity/momentum residual diagnostics; it does **not** train a PINN. A production PINN requires a differentiable solver/training environment, project-specific equations, calibration data and independent validation.

### Statistical and probabilistic learning

`P(Si | D) = P(D | Si) P(Si) / Σj P(D | Sj) P(Sj)`

Evidence likelihoods must be empirically estimated or explicitly documented as expert assumptions. Scenario probabilities are not inferred from arbitrary labels or copied from hazard occurrence probabilities.

### Risk and cascading systems

`AAL = Σh Σe λ(h,e) × L(h,e)`

Event frequencies and losses must be consistent with the study boundary and event-set basis. Dependence and cascades require conditional probabilities, copulas, Bayesian networks, event trees or validated physical/network models. Do not assume independence when hazards share drivers or infrastructure.

### Portfolio optimisation

`min x∈{0,1}ⁿ (E[L(x)], Cost(x), EquityGap(x), EcosystemLoss(x), Regret(x))`

Subject to budget, feasibility, legal, safety, service-continuity and implementation constraints. Intervention interactions, diminishing returns, synergies and displacement effects should be modelled explicitly before operational use.

### Robustness and uncertainty

Report expected outcomes with predictive intervals, tail risk (e.g. CVaR), worst-case performance, regret and sensitivity to scenario probabilities and model structure. Distinguish aleatory variability, epistemic uncertainty, parameter uncertainty, model-form uncertainty and data-quality uncertainty.

### MCDA / MCDM

The demonstrator provides TOPSIS and Pareto screening. Production decision support should additionally document criterion definitions, direction, normalisation, weights, stakeholder participation, sensitivity, veto thresholds and method comparison (e.g. AHP, PROMETHEE, ELECTRE, VIKOR). Rankings are preference-dependent, not scientific facts.

## Current implementation boundary

- `public/assets/js/mhrp-singular-engine.js`: deterministic-seed Monte Carlo screening, scenario probability updating, directed cascade probability propagation, physics/ML fusion, residual diagnostics, Pareto filtering and TOPSIS.
- `research/pinn/shallow_water_1d.py`: PyTorch 1D Saint-Venant PINN scaffold with continuity/momentum residuals, observation/PDE/initial/boundary losses, Adam training and independent RMSE validation.
- `research/statistical/probabilistic_scenario.py`: standard-library Bayesian scenario updates, sequential evidence fusion, model averaging, Brier/log scores and ensemble uncertainty summaries.
- `public/singular-risk-engine/index.html`: interactive browser workbench with editable illustrative multi-hazard, scenario, intervention, budget and uncertainty inputs plus JSON export.
- `tests/mhrp-singular-engine.test.cjs`: regression tests for core algorithms and invalid-input handling.
- `data/singular-risk-engine.json`: machine-readable architecture, links, module contracts and scientific boundaries.
- `app/future-foresight/`: existing RiskChanges-linked future-scenario and intervention decision lab.
- `app/structural-resilience/` and `public/sde/`: structural risk reduction and engineering verification branch.

## Required production extensions

1. Spatially explicit hazard footprints and exposure/vulnerability layers with CRS and resolution control.
2. Event-set simulation and conditional multi-hazard dependence, including compound and cascading failure pathways.
3. Calibrate and validate the included shallow-water PINN scaffold, then extend PINN/neural-operator training pipelines to groundwater, heat, slope and infrastructure physics.
4. Probabilistic fragility/vulnerability functions and loss exceedance curves, not only screening AAL.
5. Budget-constrained portfolio optimisation with interactions, sequencing, maintenance, lifecycle costs and distributional impacts.
6. Scenario ensembles with Bayesian model averaging, hindcasting, forecast skill and out-of-sample validation.
7. Decision thresholds, adaptation pathways, institutional responsibilities, implementation monitoring and post-event learning.
8. Versioned provenance, audit logs, human review and independent engineering/regulatory approval.

## Governance

No operational warning, public claim, engineering design approval or capital investment should be issued solely from this demonstrator. All outputs need data provenance, uncertainty disclosure, domain validation, sensitivity analysis, responsible expert review and applicable authority approval.
