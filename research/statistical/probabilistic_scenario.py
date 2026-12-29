"""Auditable probabilistic scenario learning utilities (standard library only)."""
from __future__ import annotations

import math
from typing import Iterable, Sequence


def _normalise(values: Sequence[float]) -> list[float]:
    vals = [float(v) for v in values]
    if not vals or any(not math.isfinite(v) or v < 0 for v in vals):
        raise ValueError("Probabilities/weights must be finite and non-negative.")
    total = sum(vals)
    if not math.isfinite(total) or total <= 0:
        raise ValueError("Probability/weight sum must be positive and finite.")
    return [v / total for v in vals]


def bayesian_update(priors: Sequence[float], likelihoods: Sequence[float]) -> list[float]:
    """Posterior P(S|D) proportional to prior P(S) times likelihood P(D|S)."""
    if len(priors) != len(likelihoods):
        raise ValueError("Prior and likelihood vectors must have equal lengths.")
    prior = _normalise(priors)
    likelihood = [float(v) for v in likelihoods]
    if any(not math.isfinite(v) or v < 0 for v in likelihood):
        raise ValueError("Likelihoods must be finite and non-negative.")
    return _normalise([p * l for p, l in zip(prior, likelihood)])


def sequential_update(priors: Sequence[float], evidence_likelihoods: Sequence[Sequence[float]]) -> list[float]:
    """Apply conditionally independent evidence likelihood vectors in log space."""
    if not evidence_likelihoods:
        return _normalise(priors)
    n = len(priors)
    if any(len(row) != n for row in evidence_likelihoods):
        raise ValueError("Each evidence likelihood vector must match the scenario count.")
    p = _normalise(priors)
    log_weights = [math.log(v) if v > 0 else -math.inf for v in p]
    for likelihoods in evidence_likelihoods:
        for i, likelihood in enumerate(likelihoods):
            value = float(likelihood)
            if not math.isfinite(value) or value < 0:
                raise ValueError("Likelihoods must be finite and non-negative.")
            if value == 0:
                log_weights[i] = -math.inf
            elif log_weights[i] != -math.inf:
                log_weights[i] += math.log(value)
    peak = max(log_weights)
    if not math.isfinite(peak):
        raise ValueError("Evidence assigns zero posterior probability to every scenario.")
    return _normalise([math.exp(v - peak) if math.isfinite(v) else 0.0 for v in log_weights])


def multiclass_brier_score(probabilities: Sequence[float], observed_index: int) -> float:
    p = _normalise(probabilities)
    if not isinstance(observed_index, int) or isinstance(observed_index, bool) or not 0 <= observed_index < len(p):
        raise ValueError("Observed scenario index must be an integer within range.")
    return sum((value - (1.0 if i == observed_index else 0.0)) ** 2 for i, value in enumerate(p))


def logarithmic_score(probabilities: Sequence[float], observed_index: int) -> float:
    p = _normalise(probabilities)
    if not isinstance(observed_index, int) or isinstance(observed_index, bool) or not 0 <= observed_index < len(p):
        raise ValueError("Observed scenario index must be an integer within range.")
    return -math.log(max(p[observed_index], 1e-300))


def model_average(weights: Sequence[float], predictions: Sequence[Sequence[float]]) -> list[float]:
    """Bayesian/model-ensemble average of scenario probability vectors."""
    w = _normalise(weights)
    if len(w) != len(predictions) or not predictions:
        raise ValueError("One prediction vector is required for each model weight.")
    vectors = [_normalise(row) for row in predictions]
    n = len(vectors[0])
    if any(len(row) != n for row in vectors):
        raise ValueError("All model prediction vectors must have equal lengths.")
    return _normalise([sum(w[j] * vectors[j][i] for j in range(len(w))) for i in range(n)])


def quantile(values: Sequence[float], probability: float) -> float:
    if not values:
        raise ValueError("Cannot calculate a quantile from an empty sample.")
    q = float(probability)
    if not math.isfinite(q) or not 0 <= q <= 1:
        raise ValueError("Quantile probability must be finite and between 0 and 1.")
    data = [float(v) for v in values]
    if any(not math.isfinite(v) for v in data):
        raise ValueError("Quantile values must be finite.")
    data.sort()
    position = q * (len(data) - 1)
    lower = int(math.floor(position))
    upper = min(lower + 1, len(data) - 1)
    fraction = position - lower
    return data[lower] * (1 - fraction) + data[upper] * fraction


def ensemble_summary(values: Sequence[float]) -> dict[str, float]:
    if not values:
        raise ValueError("Ensemble must not be empty.")
    data = [float(v) for v in values]
    if any(not math.isfinite(v) for v in data):
        raise ValueError("Ensemble values must be finite.")
    mean = sum(data) / len(data)
    variance = sum((v - mean) ** 2 for v in data) / max(1, len(data) - 1)
    return {
        "count": float(len(data)),
        "mean": mean,
        "sd": math.sqrt(variance),
        "p05": quantile(data, 0.05),
        "p50": quantile(data, 0.50),
        "p95": quantile(data, 0.95),
    }
