import unittest
from research.statistical.probabilistic_scenario import (
    bayesian_update, sequential_update, multiclass_brier_score,
    logarithmic_score, model_average, ensemble_summary
)


class ProbabilisticScenarioTests(unittest.TestCase):
    def test_bayesian_update(self):
        p = bayesian_update([0.6, 0.4], [0.2, 0.9])
        self.assertAlmostEqual(sum(p), 1.0)
        self.assertGreater(p[1], p[0])

    def test_sequential_evidence(self):
        p = sequential_update([0.5, 0.5], [[0.2, 0.8], [0.9, 0.3]])
        self.assertAlmostEqual(sum(p), 1.0)
        self.assertGreater(p[1], p[0])

    def test_forecast_verification_scores(self):
        p = [0.8, 0.2]
        self.assertAlmostEqual(multiclass_brier_score(p, 0), 0.08)
        self.assertGreater(logarithmic_score(p, 1), logarithmic_score(p, 0))

    def test_model_averaging(self):
        p = model_average([0.25, 0.75], [[0.8, 0.2], [0.2, 0.8]])
        self.assertAlmostEqual(p[0], 0.35)
        self.assertAlmostEqual(p[1], 0.65)

    def test_ensemble_summary(self):
        r = ensemble_summary([1, 2, 3, 4, 5])
        self.assertEqual(r["count"], 5.0)
        self.assertEqual(r["mean"], 3.0)
        self.assertLess(r["p05"], r["p50"])
        self.assertLess(r["p50"], r["p95"])

    def test_invalid_inputs_fail_closed(self):
        with self.assertRaises(ValueError):
            bayesian_update([0, 0], [1, 1])
        with self.assertRaises(ValueError):
            model_average([1], [[0.2, 0.8], [0.5, 0.5]])


if __name__ == "__main__":
    unittest.main()
