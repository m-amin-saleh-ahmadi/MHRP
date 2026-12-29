"""Research-grade 1D shallow-water PINN scaffold for MHRP.

This is a training scaffold, not a calibrated flood model. Supply SI-consistent
observations, rainfall/infiltration forcing, initial/boundary conditions and
independent validation data for a real study.
"""
from __future__ import annotations

from dataclasses import dataclass
from typing import Dict, Optional, Tuple

import torch
from torch import Tensor, nn
import torch.nn.functional as F


@dataclass
class ShallowWaterConfig:
    channel_length_m: float
    time_scale_s: float
    depth_scale_m: float = 1.0
    discharge_scale_m2s: float = 1.0
    gravity_ms2: float = 9.80665
    bed_slope: float = 0.001
    manning_n: float = 0.03
    min_depth_m: float = 1.0e-4
    continuity_scale_ms: float = 0.01
    momentum_scale_m2s2: float = 0.1
    hidden_width: int = 64
    hidden_layers: int = 4


@dataclass
class LossWeights:
    data: float = 1.0
    physics: float = 1.0
    initial: float = 1.0
    boundary: float = 1.0


class ShallowWaterPINN(nn.Module):
    """MLP surrogate constrained by 1D Saint-Venant continuity/momentum."""

    def __init__(self, config: ShallowWaterConfig):
        super().__init__()
        if config.channel_length_m <= 0 or config.time_scale_s <= 0:
            raise ValueError("Channel length and time scale must be positive.")
        self.config = config
        layers = []
        in_features = 2
        for _ in range(config.hidden_layers):
            layers.extend((nn.Linear(in_features, config.hidden_width), nn.Tanh()))
            in_features = config.hidden_width
        layers.append(nn.Linear(in_features, 2))
        self.network = nn.Sequential(*layers)
        self.register_buffer("_x_scale", torch.tensor(float(config.channel_length_m)))
        self.register_buffer("_t_scale", torch.tensor(float(config.time_scale_s)))
        self.register_buffer("_h_scale", torch.tensor(float(config.depth_scale_m)))
        self.register_buffer("_q_scale", torch.tensor(float(config.discharge_scale_m2s)))

    def forward(self, xt: Tensor) -> Tuple[Tensor, Tensor]:
        """Return positive water depth h [m] and unit-width discharge q [m²/s]."""
        scaled = torch.cat((xt[:, 0:1] / self._x_scale,
                            xt[:, 1:2] / self._t_scale), dim=1)
        raw = self.network(scaled)
        h = F.softplus(raw[:, 0:1]) * self._h_scale + self.config.min_depth_m
        q = raw[:, 1:2] * self._q_scale
        return h, q

    @staticmethod
    def _grad(value: Tensor, xt: Tensor) -> Tensor:
        return torch.autograd.grad(
            value, xt, grad_outputs=torch.ones_like(value),
            create_graph=True, retain_graph=True
        )[0]

    def residuals(
        self,
        xt: Tensor,
        rainfall_ms: Optional[Tensor] = None,
        infiltration_ms: Optional[Tensor] = None,
    ) -> Tuple[Tensor, Tensor]:
        """Return continuity [m/s] and momentum [m²/s²] residuals.

        Rectangular unit-width channel approximation; Manning friction slope
        uses hydraulic radius approximated by depth. Source terms and signs
        must be checked against the selected reach convention and data.
        """
        if not xt.requires_grad:
            xt = xt.clone().detach().requires_grad_(True)
        h, q = self(xt)
        grad_h = self._grad(h, xt)
        grad_q = self._grad(q, xt)
        h_t = grad_h[:, 1:2]
        q_x = grad_q[:, 0:1]
        q_t = grad_q[:, 1:2]

        eps = 1.0e-8
        flux = q.square() / (h + eps) + 0.5 * self.config.gravity_ms2 * h.square()
        flux_x = self._grad(flux, xt)[:, 0:1]
        friction_slope = (
            self.config.manning_n ** 2 * q * torch.abs(q)
            / torch.pow(h + eps, 10.0 / 3.0)
        )
        source = self.config.gravity_ms2 * h * (
            self.config.bed_slope - friction_slope
        )

        zeros = torch.zeros_like(h)
        rainfall = zeros if rainfall_ms is None else rainfall_ms
        infiltration = zeros if infiltration_ms is None else infiltration_ms
        continuity = h_t + q_x - rainfall + infiltration
        momentum = q_t + flux_x - source
        return continuity, momentum

    def objective(self, batch: Dict[str, Tensor], weights: LossWeights) -> Dict[str, Tensor]:
        """Compute weighted data, PDE, initial-condition and boundary losses."""
        zero = next(self.parameters()).new_zeros(())
        losses: Dict[str, Tensor] = {}
        if "collocation_xt" in batch:
            xt = batch["collocation_xt"].detach().clone().requires_grad_(True)
            rain = batch.get("rainfall_ms")
            infil = batch.get("infiltration_ms")
            r_h, r_q = self.residuals(xt, rain, infil)
            losses["physics"] = (
                torch.mean((r_h / self.config.continuity_scale_ms) ** 2)
                + torch.mean((r_q / self.config.momentum_scale_m2s2) ** 2)
            )
        else:
            losses["physics"] = zero

        if "observed_xt" in batch:
            h, q = self(batch["observed_xt"])
            losses["data"] = (
                torch.mean(((h - batch["observed_h"]) / self._h_scale) ** 2)
                + torch.mean(((q - batch["observed_q"]) / self._q_scale) ** 2)
            )
        else:
            losses["data"] = zero

        if "initial_xt" in batch:
            h0, q0 = self(batch["initial_xt"])
            losses["initial"] = (
                torch.mean(((h0 - batch["initial_h"]) / self._h_scale) ** 2)
                + torch.mean(((q0 - batch["initial_q"]) / self._q_scale) ** 2)
            )
        else:
            losses["initial"] = zero

        if "boundary_xt" in batch:
            hb, qb = self(batch["boundary_xt"])
            losses["boundary"] = (
                torch.mean(((hb - batch["boundary_h"]) / self._h_scale) ** 2)
                + torch.mean(((qb - batch["boundary_q"]) / self._q_scale) ** 2)
            )
        else:
            losses["boundary"] = zero

        total = (
            weights.data * losses["data"]
            + weights.physics * losses["physics"]
            + weights.initial * losses["initial"]
            + weights.boundary * losses["boundary"]
        )
        losses["total"] = total
        return losses


def train(
    model: ShallowWaterPINN,
    batch: Dict[str, Tensor],
    epochs: int = 5000,
    learning_rate: float = 1.0e-3,
    weights: Optional[LossWeights] = None,
    log_every: int = 250,
) -> list[dict]:
    """Adam training loop. Provide tensors on the same device as the model."""
    if epochs < 1 or learning_rate <= 0:
        raise ValueError("epochs and learning_rate must be positive.")
    weights = weights or LossWeights()
    optimizer = torch.optim.Adam(model.parameters(), lr=learning_rate)
    history = []
    for epoch in range(1, epochs + 1):
        optimizer.zero_grad(set_to_none=True)
        losses = model.objective(batch, weights)
        if not torch.isfinite(losses["total"]):
            raise FloatingPointError(f"Non-finite PINN objective at epoch {epoch}.")
        losses["total"].backward()
        optimizer.step()
        if epoch == 1 or epoch % log_every == 0 or epoch == epochs:
            history.append({
                "epoch": epoch,
                **{key: float(value.detach().cpu()) for key, value in losses.items()},
            })
    return history


@torch.no_grad()
def predict(model: ShallowWaterPINN, xt: Tensor) -> Dict[str, Tensor]:
    h, q = model(xt)
    return {"depth_m": h, "unit_discharge_m2s": q}


def validation_metrics(
    model: ShallowWaterPINN,
    xt: Tensor,
    observed_h: Tensor,
    observed_q: Tensor,
) -> Dict[str, float]:
    """Observation RMSE on an independent validation set."""
    prediction = predict(model, xt)
    h_rmse = torch.sqrt(torch.mean((prediction["depth_m"] - observed_h) ** 2))
    q_rmse = torch.sqrt(torch.mean((prediction["unit_discharge_m2s"] - observed_q) ** 2))
    return {"depth_rmse_m": float(h_rmse.cpu()), "discharge_rmse_m2s": float(q_rmse.cpu())}
