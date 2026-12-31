# SDE — Structural Design & Engineering Intelligence

SDE is the structural engineering and verification branch of MHRP. It is currently hosted as a static GitHub Pages route at:

https://m-amin-saleh-ahmadi.github.io/MHRP/sde/

## Scope
- Building, industrial, factory, mining, energy, infrastructure and agro-industrial structural systems.
- Performance-Based Design / Assessment (PBD/PBSA).
- Structural system taxonomy and concept-stage alternatives.
- Multi-criteria / multi-attribute decision screening with editable weights and ordinal scores.
- Multi-objective optimisation, reliability, uncertainty, lifecycle and resilience methods.
- Federated links to M.A.S.A. R&D, Risk, MHRP, QC, CEE and Fractal branches.

## Current implementation boundary
The first release is a static, browser-side concept and decision-support prototype. The weighted-sum ranking uses illustrative ordinal scores; it is not a structural analysis solver, code-checking engine, validated TOPSIS implementation, or professional design certification. No project data is sent to external services.

## Planned modules
1. Project brief, asset and jurisdiction register.
2. Load and hazard definition with traceable combinations.
3. Structural system generator and feasibility constraints.
4. Analysis adapters and model provenance.
5. PBD acceptance criteria and performance-state register.
6. MCDA methods: AHP, BWM, TOPSIS, PROMETHEE, ELECTRE, VIKOR, entropy and CRITIC.
7. Multi-objective optimisation and Pareto archive.
8. Reliability, fragility, sensitivity and uncertainty.
9. Lifecycle cost, embodied carbon, durability and resilience.
10. BIM/GIS/data interoperability, QA/QC, independent review and release control.

## Nodal structural analysis integration

The SDE gateway at [nodal-workbench.html](nodal-workbench.html) connects users to the upstream [Nodal](https://github.com/hse95/nodal) browser application for parametric modelling, finite-element analysis, structural visualisation and calculation reports. The gateway documents capability boundaries, core equations, upstream verification references, licence attribution and review gates.

This is an external application launch and engineering hand-off guide; it does not claim that Nodal source code has been vendored or that automatic cross-site model transfer is active. For each reviewed project, preserve the native model file, upstream version, SI units, assumptions, loads, solver settings, warnings, results and independent-check evidence.

## Governance
Use only applicable, verified code editions and project specifications. All engineering outputs require competent professional review, independent checking where required, and jurisdiction-specific approval.


## MHRP integration

SDE is hosted inside the MHRP GitHub Pages deployment at `/MHRP/sde/`. It supplies structural-system selection, performance-based design evidence, engineering calculations and verification inputs to MHRP's multi-hazard risk-reduction and resilience workflows. MHRP is the parent system; SDE is a specialist subordinate branch.
