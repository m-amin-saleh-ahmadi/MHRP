"""Reproducible DeepXDE backend benchmark on a steady uniform-flow solution.

Run in isolated environments:
  DDE_BACKEND=tensorflow python -m research.pinn.benchmark_backends
  DDE_BACKEND=pytorch python -m research.pinn.benchmark_backends
  DDE_BACKEND=jax python -m research.pinn.benchmark_backends

This is a backend smoke/performance comparison, NOT dynamic flood validation.
The CI matrix uses a short run; use the default longer run for local reproducibility.
The analytical steady solution is h=1 m and q=sqrt(S0*h^(10/3)/n^2).
Use identical hardware, Python, DeepXDE version, seed and CLI parameters.
"""
from __future__ import annotations

import argparse
import json
import os
import platform
import time
from importlib.metadata import PackageNotFoundError, version
from pathlib import Path

import numpy as np

from research.pinn.deepxde_shallow_water_1d import (
    ShallowWaterConfig,
    build_model,
    selected_backend,
)


def package_version(name: str) -> str | None:
    try:
        return version(name)
    except PackageNotFoundError:
        return None


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--iterations", type=int, default=1200)
    parser.add_argument("--collocation-points", type=int, default=2048)
    parser.add_argument("--seed", type=int, default=20261229)
    parser.add_argument("--output", type=Path, default=None)
    args = parser.parse_args()

    if args.iterations < 1 or args.collocation_points < 64:
        parser.error("iterations must be positive and collocation-points >= 64")

    # Backend is selected in the shell before DeepXDE import.
    import deepxde as dde

    dde.config.set_random_seed(args.seed)
    h_exact = 1.0
    slope = 0.001
    manning_n = 0.03
    q_exact = float(np.sqrt(slope * h_exact ** (10.0 / 3.0) / manning_n ** 2))

    config = ShallowWaterConfig(
        length_m=1000.0,
        duration_s=600.0,
        bed_slope=slope,
        manning_n=manning_n,
        hidden_width=32,
        hidden_layers=3,
        collocation_points=args.collocation_points,
        boundary_points=128,
        initial_points=128,
        test_points=512,
    )

    def constant(value):
        return lambda x: np.full((len(x), 1), value, dtype=np.float64)

    model = build_model(
        config,
        initial_depth=constant(h_exact),
        initial_discharge=constant(q_exact),
        upstream_discharge=constant(q_exact),
        downstream_depth=constant(h_exact),
    )

    model.compile("adam", lr=1.0e-3)
    started = time.perf_counter()
    history, _ = model.train(iterations=args.iterations, display_every=max(1, args.iterations))
    elapsed = time.perf_counter() - started

    x = np.linspace(0.0, config.length_m, 101)
    t = np.linspace(0.0, config.duration_s, 51)
    xx, tt = np.meshgrid(x, t)
    points = np.column_stack([xx.ravel(), tt.ravel()])
    prediction = np.asarray(model.predict(points), dtype=np.float64)
    exact = np.column_stack([
        np.full(len(points), h_exact),
        np.full(len(points), q_exact),
    ])
    rmse = np.sqrt(np.mean((prediction - exact) ** 2, axis=0))
    relative_rmse = rmse / np.maximum(np.sqrt(np.mean(exact ** 2, axis=0)), 1.0e-12)

    last_loss = np.asarray(history.loss_train[-1], dtype=float)
    result = {
        "benchmark": "saint_venant_steady_uniform_flow",
        "scope": "backend smoke/performance benchmark; not operational validation",
        "backend": selected_backend(),
        "requested_backend": os.environ.get("DDE_BACKEND"),
        "deepxde": package_version("deepxde"),
        "numpy": np.__version__,
        "python": platform.python_version(),
        "platform": platform.platform(),
        "seed": args.seed,
        "iterations": args.iterations,
        "collocation_points": args.collocation_points,
        "elapsed_seconds": round(elapsed, 6),
        "final_total_training_loss": float(np.sum(last_loss)),
        "depth_rmse_m": float(rmse[0]),
        "unit_discharge_rmse_m2_s": float(rmse[1]),
        "depth_relative_rmse": float(relative_rmse[0]),
        "discharge_relative_rmse": float(relative_rmse[1]),
        "exact_depth_m": h_exact,
        "exact_unit_discharge_m2_s": q_exact,
        "acceptance": {
            "finite_predictions": bool(np.isfinite(prediction).all()),
            "positive_depth": bool((prediction[:, 0] > 0.0).all()),
            "finite_loss": bool(np.isfinite(last_loss).all()),
        },
    }

    encoded = json.dumps(result, indent=2, sort_keys=True) + "\n"
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(encoded, encoding="utf-8")
    print(encoded, end="")
    return 0 if all(result["acceptance"].values()) else 2


if __name__ == "__main__":
    raise SystemExit(main())
