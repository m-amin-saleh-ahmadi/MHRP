import json, tempfile, unittest
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from research.core.singular_cognitive_core import EventLedger, ModuleSpec, ModuleResult, PhysicsGate, SingularCognitiveCore, StatisticalLearner

class CoreTests(unittest.TestCase):
    def make(self, modules=None, ledger=None):
        return SingularCognitiveCore(modules or [ModuleSpec("ingest","data"),ModuleSpec("hydrology","hazard",("ingest",)),ModuleSpec("portfolio","decision",("hydrology",))],
            StatisticalLearner(["pinn","statistical"]), PhysicsGate({"mass_balance":.02,"momentum":.05}), ledger)
    def test_order_and_cycle(self):
        c=self.make(); self.assertEqual(c.execution_order(),["ingest","hydrology","portfolio"])
        with self.assertRaisesRegex(ValueError,"cycle"): self.make([ModuleSpec("a","x",("b",)),ModuleSpec("b","x",("a",))])
    def test_cycle_stays_screening_without_validation_and_approval(self):
        c=self.make()
        handlers={n:(lambda ctx,k=n:ModuleResult(k,"completed",validation_status="validated",model_version="test")) for n in c.modules}
        r=c.run({},handlers,residuals={"mass_balance":.01,"momentum":.02})
        self.assertEqual(r["decision_status"],"screening_only")
        r=c.run({},handlers,residuals={"mass_balance":.01,"momentum":.02},human_approval=True)
        self.assertEqual(r["decision_status"],"approved_for_review")
    def test_missing_handler_or_physics_failure_blocks(self):
        c=self.make(); r=c.run({},{"ingest":lambda _:ModuleResult("ingest","completed",validation_status="validated")},
            residuals={"mass_balance":.5,"momentum":.01},human_approval=True)
        self.assertEqual(r["decision_status"],"screening_only")
    def test_verified_feedback_only(self):
        l=StatisticalLearner(["a","b"])
        with self.assertRaises(PermissionError): l.update({"a":.1,"b":.9},verified=False)
        w=l.update({"a":.1,"b":.9},verified=True); self.assertGreater(w["a"],w["b"])
        self.assertAlmostEqual(sum(w.values()),1)
    def test_hash_ledger_detects_tampering(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"events.jsonl"; l=EventLedger(p); l.append("test",{"x":1})
            self.assertEqual(EventLedger(p).head,l.head)
            row=json.loads(p.read_text().splitlines()[0]); row["payload"]["x"]=2; p.write_text(json.dumps(row)+"\\n")
            with self.assertRaisesRegex(ValueError,"integrity"): EventLedger(p)
    def test_ingestion_requires_provenance(self):
        c=self.make()
        with self.assertRaisesRegex(ValueError,"provenance"): c.ingest("sensor",[{"x":1}],{})
        c.ingest("sensor",[{"x":1}],{"source_uri":"urn:test:sensor"})
        self.assertEqual(c.system_snapshot()["memory_counts"]["observations"],1)

if __name__=="__main__": unittest.main()
