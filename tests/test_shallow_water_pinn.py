"""Numerical assurance tests for the 1D Saint-Venant PINN scaffold.

These are manufactured-solution and autograd checks, not calibration or
validation against observed flood events.
"""
import math
import unittest

import torch
from torch import nn

from research.pinn.shallow_water_1d import (
    LossWeights,
    ShallowWaterConfig,
    ShallowWaterPINN,
    validation_metrics,
)


class ShallowWaterPINNTests(unittest.TestCase):
    def make_uniform_flow(self):
        depth = 1.2
        discharge = 0.4
        roughness = 0.03
        friction_slope = roughness**2 * discharge * abs(discharge) / depth ** (10.0 / 3.0)
        config = ShallowWaterConfig(
            channel_length_m=100.0,
            time_scale_s=60.0,
            depth_scale_m=1.0,
            discharge_scale_m2s=1.0,
            bed_slope=friction_slope,
            manning_n=roughness,
            min_depth_m=1.0e-4,
            continuity_scale_ms=0.01,
            momentum_scale_m2s2=0.1,
        )
        model = ShallowWaterPINN(config)
        for parameter in model.parameters():
            nn.init.zeros_(parameter)
        raw_depth = math.log(math.expm1((depth - config.min_depth_m) / config.depth_scale_m))
        with torch.no_grad():
            model.network[-1].bias[0] = raw_depth
            model.network[-1].bias[1] = discharge / config.discharge_scale_m2s
        coordinates = torch.tensor(
            [[0.0, 0.0], [10.0, 10.0], [50.0, 30.0], [100.0, 60.0]],
            dtype=torch.float32,
            requires_grad=True,
        )
        return model, coordinates, depth, discharge

    def test_uniform_flow_is_a_manufactured_steady_solution(self):
        model, coordinates, depth, discharge = self.make_uniform_flow()
        h, q = model(coordinates)
        self.assertTrue(torch.allclose(h, torch.full_like(h, depth), atol=2e-6))
        self.assertTrue(torch.allclose(q, torch.full_like(q, discharge), atol=1e-7))
        continuity, momentum = model.residuals(coordinates)
        self.assertTrue(torch.allclose(continuity, torch.zeros_like(continuity), atol=2e-6))
        self.assertTrue(torch.allclose(momentum, torch.zeros_like(momentum), atol=2e-5))

    def test_rainfall_and_infiltration_sign_convention(self):
        model, coordinates, _, _ = self.make_uniform_flow()
        rainfall = torch.full((coordinates.shape[0], 1), 0.003)
        infiltration = torch.full((coordinates.shape[0], 1), 0.001)
        continuity, _ = model.residuals(coordinates, rainfall, infiltration)
        expected = torch.full_like(continuity, -0.002)
        self.assertTrue(torch.allclose(continuity, expected, atol=2e-6))

    def test_objective_backpropagates_finite_gradients(self):
        model, coordinates, depth, discharge = self.make_uniform_flow()
        n = coordinates.shape[0]
        batch = {
            "collocation_xt": coordinates.detach(),
            "observed_xt": coordinates.detach(),
            "observed_h": torch.full((n, 1), depth + 0.05),
            "observed_q": torch.full((n, 1), discharge + 0.02),
            "initial_xt": coordinates[:2].detach(),
            "initial_h": torch.full((2, 1), depth),
            "initial_q": torch.full((2, 1), discharge),
            "boundary_xt": coordinates[-2:].detach(),
            "boundary_h": torch.full((2, 1), depth),
            "boundary_q": torch.full((2, 1), discharge),
        }
        losses = model.objective(batch, LossWeights())
        self.assertEqual(set(losses), {"physics", "data", "initial", "boundary", "total"})
        self.assertTrue(all(torch.isfinite(value).item() for value in losses.values()))
        losses["total"].backward()
        gradients = [p.grad for p in model.parameters() if p.grad is not None]
        self.assertTrue(gradients)
        self.assertTrue(all(torch.isfinite(grad).all().item() for grad in gradients))

    def test_independent_prediction_metrics_are_zero_for_exact_state(self):
        model, coordinates, depth, discharge = self.make_uniform_flow()
        metrics = validation_metrics(
            model,
            coordinates.detach(),
            torch.full((coordinates.shape[0], 1), depth),
            torch.full((coordinates.shape[0], 1), discharge),
        )
        self.assertLess(metrics["depth_rmse_m"], 2e-6)
        self.assertLess(metrics["discharge_rmse_m2s"], 1e-7)

    def test_forward_keeps_depth_positive_for_random_coordinates(self):
        torch.manual_seed(23)
        model = ShallowWaterPINN(
            ShallowWaterConfig(channel_length_m=100.0, time_scale_s=60.0)
        )
        h, q = model(torch.rand(16, 2))
        self.assertTrue(torch.isfinite(h).all().item())
        self.assertTrue(torch.isfinite(q).all().item())
        self.assertTrue((h > 0).all().item())


if __name__ == "__main__":
    unittest.main()
