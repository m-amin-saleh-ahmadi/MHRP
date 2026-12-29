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
        spec.loader.exec_module(module)
        with self.assertRaisesRegex(ValueError, "Missing required MHRP handlers"):
            module.build_mhrp_graph({})


if __name__ == "__main__":
    unittest.main()
