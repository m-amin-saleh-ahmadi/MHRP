import json
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


class ResearchIntegrationTests(unittest.TestCase):
    def test_catalog_is_valid_and_has_required_fields(self):
        catalog = json.loads(
            (ROOT / "research/integrations/catalog.json").read_text(encoding="utf-8")
        )
        self.assertEqual(catalog["schema_version"], "1.0.0")
        self.assertTrue(catalog["integrations"])
        ids = set()
        for item in catalog["integrations"]:
            self.assertTrue(item.get("id"))
            self.assertTrue(item.get("module"))
            self.assertTrue(item.get("role"))
            self.assertTrue(item.get("source"))
            self.assertTrue(item.get("status"))
            self.assertNotIn(item["id"], ids)
            ids.add(item["id"])

    def test_research_python_sources_compile(self):
        files = [
            ROOT / "research/pinn/deepxde_shallow_water_1d.py",
            ROOT / "research/pinn/shallow_water_1d.py",
            ROOT / "research/statistical/probabilistic_scenario.py",
            ROOT / "research/agents/mhrp_graph.py",
        ]
        for path in files:
            source = path.read_text(encoding="utf-8")
            compile(source, str(path), "exec")

    def test_agent_graph_fails_closed_without_handlers(self):
        import importlib.util

        path = ROOT / "research/agents/mhrp_graph.py"
        spec = importlib.util.spec_from_file_location("mhrp_graph", path)
        module = importlib.util.module_from_spec(spec)
        import sys
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        with self.assertRaisesRegex(ValueError, "Missing required MHRP handlers"):
            module.build_mhrp_graph({})

    def test_agent_output_contract_requires_traceability(self):
        import importlib.util

        path = ROOT / "research/agents/mhrp_graph.py"
        spec = importlib.util.spec_from_file_location("mhrp_graph_contracts", path)
        module = importlib.util.module_from_spec(spec)
        import sys
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        valid = {
            "evidence": [{"source": "synthetic-test"}],
            "model_version": "test-0.1",
            "assumptions": ["synthetic input"],
            "warnings": [],
            "validation_status": "screening_only",
        }
        self.assertEqual(module.validate_stage_result("test_agent", valid), valid)
        with self.assertRaisesRegex(ValueError, "missing required fields"):
            module.validate_stage_result("test_agent", {"evidence": []})

    def test_dataset_intake_requires_explicit_review_and_pinned_sources(self):
        import importlib.util

        path = ROOT / "research/data/intake.py"
        spec = importlib.util.spec_from_file_location("mhrp_dataset_intake", path)
        module = importlib.util.module_from_spec(spec)
        import sys
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        base = {
            "provider": "huggingface",
            "repo_id": "owner/flood-data",
            "revision": "0123456789abcdef0123456789abcdef01234567",
            "license": "CC-BY-4.0",
            "citation": "Example dataset citation",
            "geographic_coverage": "test basin",
            "temporal_coverage": "2000-2020",
            "units": "m, m3/s, EPSG:4326",
            "approved": True,
        }
        module.validate_entry(base)
        unapproved = dict(base, approved=False)
        with self.assertRaisesRegex(ValueError, "explicit approved"):
            module.validate_entry(unapproved)
        unpinned = dict(base, revision="main")
        with self.assertRaisesRegex(ValueError, "40-character commit SHA"):
            module.validate_entry(unpinned)

    def test_langgraph_pipeline_requires_human_approval(self):
        import importlib.util

        path = ROOT / "research/agents/mhrp_graph.py"
        spec = importlib.util.spec_from_file_location("mhrp_graph_runtime", path)
        module = importlib.util.module_from_spec(spec)
        import sys
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        try:
            import langgraph  # noqa: F401
        except ImportError:
            self.skipTest("LangGraph optional dependency is not installed")
        STAGES = module.STAGES
        build_mhrp_graph = module.build_mhrp_graph
        result = {
            "evidence": [{"source": "synthetic-test"}],
            "model_version": "test-0.1",
            "assumptions": ["synthetic input"],
            "warnings": [],
            "validation_status": "screening_only",
        }
        handlers = {name: (lambda state, value=result: value) for name, _ in STAGES}
        graph = build_mhrp_graph(handlers)
        pending = graph.invoke({"inputs": {}, "human_approval": False})
        self.assertEqual(pending["status"], "awaiting_human_approval")
        approved = graph.invoke({"inputs": {}, "human_approval": True})
        self.assertEqual(approved["status"], "reviewed_with_human_approval")


if __name__ == "__main__":
    unittest.main()
