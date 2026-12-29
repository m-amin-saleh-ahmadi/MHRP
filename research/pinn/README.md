# PINN research module

This package contains a 1D shallow-water (Saint-Venant) physics-informed neural network scaffold.

## Install

Use a dedicated research environment and install PyTorch appropriate for the target CPU/GPU from the official PyTorch installation selector. Then install:

```bash
python -m pip install -r requirements-pinn.txt
```

## Model contract

- Inputs: channel coordinate x [m] and time t [s].
- Outputs: positive water depth h [m] and unit-width discharge q [m²/s].
- Physics residuals: continuity and conservative momentum equations.
- Losses: observations, PDE collocation, initial conditions and boundary conditions.
- Training: Adam; validation: independent observation RMSE.

Supply SI-consistent rainfall/infiltration forcing, reach geometry, bed slope, roughness, initial and boundary conditions, observations and a separate validation period. Check equation signs, hydraulic radius approximation and source terms for the actual reach before calibration.

This is not a calibrated model and does not provide operational flood forecasts without data, calibration, hindcasting, uncertainty quantification and independent hydraulic review.
