"""Backend-selectable 1D Saint-Venant PINN using DeepXDE.

Select the backend BEFORE importing this module:
    DDE_BACKEND=tensorflow python -m research.pinn.deepxde_shallow_water_1d
or
    DDE_BACKEND=pytorch python -m research.pinn.deepxde_shallow_water_1d

This is a configurable research scaffold, not a calibrated operational flood model.
The default boundary setup (upstream discharge, downstream depth) is only a
template; adapt it to the hydraulic reach and verify units/sign conventions.
"""
from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Callable

# DeepXDE reads this variable during import. Do not silently override a caller.
os.environ.setdefault("DDE_BACKEND", "tensorflow")

import deepxde as dde
import numpy as np


@dataclass(frozen=True)
class ShallowWaterConfig:
    length_m: float
    duration_s: float
    bed_slope: float
    manning_n: float
    gravity_ms2: float = 9.80665
    hidden_width: int = 64
    hidden_layers: int = 4
    collocation_points: int = 12000
    boundary_points: int = 500
    initial_points: int = 1000
    test_points: int = 2000

    def validate(self) -> None:
        if self.length_m <= 0 or self.duration_s <= 0:
            raise ValueError("length_m and duration_s must be positive")
        if self.manning_n <= 0 or self.gravity_ms2 <= 0:
            raise ValueError("Manning n and gravity must be positive")
        if self.hidden_width < 2 or self.hidden_layers < 1:
            raise ValueError("Network width/layers are invalid")


def saint_venant_residual(config: ShallowWaterConfig):
    """Return continuity and conservative momentum residuals.

    Rectangular unit-width channel approximation:
      h_t + q_x = 0
      q_t + (q²/h + g h²/2)_x - g h (S0 - Sf) = 0
      Sf = n² q |q| / h^(10/3)
    Rainfall/lateral inflow and infiltration are intentionally not implicit.
    Add calibrated source terms explicitly when the study requires them.
    """
    g = config.gravity_ms2
    s0 = config.bed_slope
    n = config.manning_n

    def pde(x, y):
        # DeepXDE's JAX reverse-mode API carries (values, pointwise callable)
        # tuples for higher derivatives; the other backends return values only.
        is_jax = dde.backend.backend_name == "jax"
        values = y[0] if is_jax else y

        # build_model applies an exponential output transform to keep h positive.
        h = values[:, 0:1]
        q = values[:, 1:2]

        def derivative(component: int, coordinate: int):
            result = dde.grad.jacobian(y, x, i=component, j=coordinate)
            return result[0] if is_jax else result

        h_t = derivative(0, 1)
        h_x = derivative(0, 0)
        q_t = derivative(1, 1)
        q_x = derivative(1, 0)

        flux_x = (2.0 * q / h) * q_x - (q ** 2 / (h ** 2)) * h_x + g * h * h_x
        friction_slope = n ** 2 * q * dde.backend.abs(q) / (h ** (10.0 / 3.0))
        continuity = h_t + q_x
        momentum = q_t + flux_x - g * h * (s0 - friction_slope)
        return [continuity, momentum]

    return pde


def build_model(
    config: ShallowWaterConfig,
    initial_depth: Callable,
    initial_discharge: Callable,
    upstream_discharge: Callable,
    downstream_depth: Callable,
):
    """Build a TimePDE problem with explicit initial and boundary functions.

    Functions accept x (an N×2 array of [space, time]) and return N×1 arrays.
    Boundary template: prescribed q at x=0 and h at x=L.
    """
    config.validate()
    geom = dde.geometry.Interval(0.0, config.length_m)
    timedomain = dde.geometry.TimeDomain(0.0, config.duration_s)
    geomtime = dde.geometry.GeometryXTime(geom, timedomain)

    def at_upstream(x, on_boundary):
        return on_boundary and np.isclose(x[0], 0.0)

    def at_downstream(x, on_boundary):
        return on_boundary and np.isclose(x[0], config.length_m)

    ic_h = dde.icbc.IC(
        geomtime, initial_depth,
        lambda _, on_initial: on_initial, component=0
    )
    ic_q = dde.icbc.IC(
        geomtime, initial_discharge,
        lambda _, on_initial: on_initial, component=1
    )
    bc_q_upstream = dde.icbc.DirichletBC(
        geomtime, upstream_discharge, at_upstream, component=1
    )
    bc_h_downstream = dde.icbc.DirichletBC(
        geomtime, downstream_depth, at_downstream, component=0
    )

    data = dde.data.TimePDE(
        geomtime,
        saint_venant_residual(config),
        [ic_h, ic_q, bc_q_upstream, bc_h_downstream],
        num_domain=config.collocation_points,
        num_boundary=config.boundary_points,
        num_initial=config.initial_points,
        num_test=config.test_points,
    )
    net = dde.nn.FNN(
        [2] + [config.hidden_width] * config.hidden_layers + [2],
        "tanh",
        "Glorot normal",
    )
    # DeepXDE's JAX backend omits exp from its public tensor API; use jax.numpy
    # directly for this backend while keeping the same transform for all others.
    if dde.backend.backend_name == "jax":
        import jax.numpy as jnp
        positive_exp = jnp.exp
    else:
        positive_exp = dde.backend.exp

    # Represent log-depth internally; physical depth remains strictly positive.
    net.apply_output_transform(
        lambda x, y: dde.backend.concat(
            [positive_exp(y[:, 0:1]), y[:, 1:2]], axis=1
        )
    )
    model = dde.Model(data, net)
    return model


def train_model(model, iterations: int = 20000, learning_rate: float = 1.0e-3):
    if iterations < 1 or learning_rate <= 0:
        raise ValueError("iterations and learning_rate must be positive")
    model.compile("adam", lr=learning_rate)
    return model.train(iterations=iterations)


def selected_backend() -> str:
    return str(dde.backend.backend_name)


if __name__ == "__main__":
    print(
        "DeepXDE shallow-water PINN scaffold loaded. "
        f"Backend={selected_backend()}. "
        "Call build_model() with reach-specific initial/boundary data before training."
    )
