# MHRP ↔ RiskChanges integration contract

## Purpose

The MHRP Probabilistic Futures & Multi-Criteria Risk Reduction Lab consumes published results from the M.A.S.A. RiskChanges browser-local risk engine. The integration connects quantified baseline risk to anticipatory intervention appraisal without treating planning assumptions as measured effects.

## Runtime and data path

- Canonical bus script: `https://m-amin-saleh-ahmadi.github.io/assets/js/masa-system-integration.js`
- Global interface: `window.MASA_SYSTEM`
- Manifest key: `masa-system-data-contract-v2`
- Storage: same-origin `localStorage` metadata and IndexedDB GeoJSON store.
- Required browser context: the M.A.S.A. main site, RiskChanges and MHRP must be opened in the same browser profile. This is not a cloud database or cross-device synchronization.

MHRP loads the canonical bus script if it is not already present, reads `getSnapshot()`, and imports the latest published RiskChanges outputs. Import is read-only. The Singular Risk Engine exposes a read-only import panel that preserves the study, risk, exposure and uncertainty payloads in the exported decision record. It does not redistribute a transferred aggregate AAL across individual hazards or silently overwrite the hazard-level inputs. MHRP Future Foresight publishes an optional decision summary using `publish("decision", payload, "MHRP Future Foresight")`.

## Imported evidence

| RiskChanges field | MHRP use |
|---|---|
| `risk.annualAverageLoss` | Baseline AAL for indicative avoided annual loss |
| `risk.currency`, `risk.priceYear` | Units and price-year context |
| `risk.exposedAssetValue` | Contextual exposure metric |
| `risk.exposureFraction` | Contextual exposed-value fraction |
| `risk.exposedPopulation` | Contextual population exposure |
| `exposure.assetCount`, `exposure.exposedAssetCount`, `exposure.missingValues` | Spatial exposure provenance and data-quality context |
| `uncertainty.trials`, `uncertainty.quantiles.p05/p50/p95` | Baseline AAL uncertainty context and avoided-loss interval |
| `resilience` | Preserved as imported evidence for audit/export; not converted into a new calibrated probability |

## Decision calculations

For intervention option (j), with user-entered scenario-conditional reduction (r_{js}) (0–100) and posterior scenario probability (p_s):

[
E[r_j] = \sum_s p_s r_{js}
]

[
\text{Indicative avoided AAL}_j = \text{RiskChanges AAL} \times E[r_j]/100
]

If RiskChanges Monte Carlo quantiles are available:

[
[\text{Avoided AAL}_{05},\text{Avoided AAL}_{95}]
=
[\text{AAL}_{05},\text{AAL}_{95}] \times E[r_j]/100
]

The RiskChanges Monte Carlo implementation currently samples a common multiplier on asset values. Therefore the transferred P05–P95 interval is a baseline-value uncertainty propagation, not a spatially correlated hazard-field simulation, event-set uncertainty model or full uncertainty propagation through MHRP scenarios.

## What the integration does not infer

- RiskChanges AAL is not used to invent or automatically update MHRP scenario probabilities.
- Exposure fractions do not imply vulnerability or damage ratios.
- MHRP percentage reductions remain user-entered planning estimates; avoided AAL is consequently an indicative screening calculation, not an independently simulated residual-risk result.
- The current MHRP MCDA ranks individual intervention alternatives. It does not optimize budget-constrained combinations, pairwise synergies, dependencies or full portfolio interactions.
- AAL comparability requires consistent study boundary, hazard event set, event-frequency basis, vulnerability functions, currency, price year and asset inventory.
- A successful browser hand-off confirms data transfer only; it does not establish scientific validity or operational fitness.

## Operational workflow

1. Open the M.A.S.A. main GIS workspace and publish the study boundary, hazard and exposure GeoJSON layers.
2. Open RiskChanges in the same browser profile; import the shared layers and verify CRS, geometry, asset fields, currency and price year.
3. Define event frequencies, hazard intensity units and vulnerability curves; calculate exposure and probabilistic risk.
4. Run RiskChanges Monte Carlo uncertainty analysis when required. Confirm its common asset-value multiplier limitation.
5. Open MHRP → Probabilistic Futures & Decision Lab and refresh the RiskChanges evidence panel.
6. Review AAL, exposure, population and P05–P95 uncertainty. Replace illustrative intervention reductions and MCDA scores with project evidence.
7. Publish the decision summary to the shared manifest and export the complete MHRP JSON decision record.
8. Preserve source GeoJSON, RiskChanges project JSON/CSV, model versions, parameter assumptions, validation evidence and the MHRP decision export together.

## Verification

The MHRP Playwright smoke test injects a representative `MASA_SYSTEM` fixture and verifies:
- RiskChanges AAL, exposure and uncertainty import;
- Monte Carlo P05–P95 propagation;
- scenario prior validation and intervention matrix updates;
- decision-summary publication to the shared study bus;
- JSON decision-record export.

This automated contract test does not replace a manual end-to-end run using a real project dataset in the same browser profile.
