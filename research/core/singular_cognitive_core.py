"""Auditable singular cognitive core for MHRP; standard-library only."""
from __future__ import annotations
from dataclasses import asdict, dataclass, field
from hashlib import sha256
import json, math
from pathlib import Path
from typing import Any, Callable, Iterable

@dataclass(frozen=True)
class ModuleSpec:
    module_id: str
    domain: str
    depends_on: tuple[str, ...] = ()
    required_inputs: tuple[str, ...] = ()
    enabled: bool = True

@dataclass
class ModuleResult:
    module_id: str
    status: str
    payload: dict[str, Any] = field(default_factory=dict)
    evidence: list[dict[str, Any]] = field(default_factory=list)
    assumptions: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    model_version: str = "unknown"
    validation_status: str = "not_validated"

class EventLedger:
    """Append-only JSONL audit log with a SHA-256 hash chain."""
    def __init__(self, path: str | Path | None = None):
        self.path = Path(path) if path else None
        self.events, self.head = [], "0" * 64
        if self.path and self.path.exists():
            for line in self.path.read_text(encoding="utf-8").splitlines():
                if line.strip():
                    event = json.loads(line)
                    self._verify(event)
                    self.events.append(event)
                    self.head = event["hash"]

    def _verify(self, event):
        body = {k: v for k, v in event.items() if k != "hash"}
        if body.get("previous_hash") != self.head:
            raise ValueError("Event ledger hash-chain predecessor mismatch")
        expected = sha256(json.dumps(body, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode()).hexdigest()
        if event.get("hash") != expected:
            raise ValueError("Event ledger integrity check failed")

    def append(self, event_type, payload):
        body = {"sequence": len(self.events)+1, "event_type": event_type, "payload": payload, "previous_hash": self.head}
        digest = sha256(json.dumps(body, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode()).hexdigest()
        event = {**body, "hash": digest}
        if self.path:
            self.path.parent.mkdir(parents=True, exist_ok=True)
            with self.path.open("a", encoding="utf-8") as f:
                f.write(json.dumps(event, sort_keys=True, ensure_ascii=False) + "\\n")
        self.events.append(event); self.head = digest
        return event

class StatisticalLearner:
    """Online exponential-weights ensemble; verified feedback only."""
    def __init__(self, model_ids: Iterable[str], learning_rate=0.25):
        ids = tuple(model_ids)
        if not ids or len(set(ids)) != len(ids): raise ValueError("Model IDs must be non-empty and unique")
        if not math.isfinite(learning_rate) or learning_rate <= 0: raise ValueError("learning_rate must be positive")
        self.weights = {k: 1/len(ids) for k in ids}
        self.learning_rate, self.updates = learning_rate, 0

    def update(self, losses, *, verified):
        if not verified: raise PermissionError("Unverified feedback cannot update model weights")
        if set(losses) != set(self.weights): raise ValueError("Losses required for every registered model")
        clean = {k: float(v) for k,v in losses.items()}
        if any(not math.isfinite(v) or v < 0 for v in clean.values()): raise ValueError("Losses must be finite and non-negative")
        logits = {k: math.log(max(w,1e-300))-self.learning_rate*clean[k] for k,w in self.weights.items()}
        peak=max(logits.values()); raw={k: math.exp(v-peak) for k,v in logits.items()}; total=sum(raw.values())
        self.weights={k:v/total for k,v in raw.items()}; self.updates += 1
        return dict(self.weights)

class PhysicsGate:
    def __init__(self, tolerances):
        if not tolerances or any(not math.isfinite(float(v)) or float(v)<0 for v in tolerances.values()):
            raise ValueError("Physics tolerances must be finite and non-negative")
        self.tolerances={k:float(v) for k,v in tolerances.items()}

    def evaluate(self, residuals):
        missing=sorted(set(self.tolerances)-set(residuals)); checks={}
        if missing: return {"passed":False,"status":"incomplete","missing":missing,"checks":checks}
        for name,tol in self.tolerances.items():
            value=float(residuals[name]); checks[name]={"residual":value,"tolerance":tol,"passed":math.isfinite(value) and abs(value)<=tol}
        passed=all(v["passed"] for v in checks.values())
        return {"passed":passed,"status":"passed" if passed else "failed","missing":[],"checks":checks}

class SingularCognitiveCore:
    """Central registry, DAG scheduler, shared memory, feedback and safety gates."""
    def __init__(self, modules, learner, physics_gate, ledger=None):
        specs=tuple(modules); self.modules={m.module_id:m for m in specs}
        if not specs or len(self.modules)!=len(specs): raise ValueError("Modules must be non-empty with unique IDs")
        self.learner,self.physics_gate=learner,physics_gate
        self.ledger=ledger or EventLedger()
        self.shared_memory={"observations":[],"hypotheses":[],"decisions":[],"feedback":[]}
        self._validate_dependencies()

    def _validate_dependencies(self):
        for spec in self.modules.values():
            unknown=set(spec.depends_on)-self.modules.keys()
            if unknown: raise ValueError(f"{spec.module_id} has unknown dependencies: {sorted(unknown)}")
        self.execution_order()

    def execution_order(self):
        remaining={k for k,v in self.modules.items() if v.enabled}; ordered=[]
        while remaining:
            ready=sorted(k for k in remaining if set(self.modules[k].depends_on).isdisjoint(remaining))
            if not ready: raise ValueError("Module dependency cycle detected")
            ordered.extend(ready); remaining.difference_update(ready)
        return ordered

    def ingest(self, source, records, provenance):
        if not source or not isinstance(records,list) or not provenance.get("source_uri"):
            raise ValueError("Ingestion requires source, records and source_uri provenance")
        item={"source":source,"records":records,"provenance":provenance}
        self.shared_memory["observations"].append(item); self.ledger.append("observation_ingested",item)

    def run(self, inputs, handlers, *, residuals, human_approval=False):
        context={"inputs":inputs,"memory":self.shared_memory,"model_weights":dict(self.learner.weights),"results":{}}
        for mid in self.execution_order():
            spec=self.modules[mid]
            missing=[k for k in spec.required_inputs if k not in inputs and k not in context["results"]]
            if missing: result=ModuleResult(mid,"blocked_missing_inputs",warnings=[f"Missing inputs: {missing}"])
            elif mid not in handlers: result=ModuleResult(mid,"blocked_no_handler",warnings=["No specialist handler injected"])
            else:
                result=handlers[mid](context)
                if not isinstance(result,ModuleResult) or result.module_id!=mid: raise TypeError(f"Handler {mid} must return its ModuleResult")
            context["results"][mid]=asdict(result); self.ledger.append("module_result",asdict(result))
        physics=self.physics_gate.evaluate(residuals)
        valid=all(r["status"]=="completed" and r["validation_status"]=="validated" for r in context["results"].values())
        status="approved_for_review" if human_approval and physics["passed"] and valid else "screening_only"
        report={"execution_order":self.execution_order(),"results":context["results"],"physics_gate":physics,
                "statistical_model_weights":dict(self.learner.weights),"all_modules_validated":valid,
                "human_approval":bool(human_approval),"decision_status":status,
                "limitations":["Human approval does not replace statutory or professional sign-off.",
                               "No operational forecast is implied without independent validation."]}
        self.ledger.append("cognitive_cycle_completed",report); return report

    def learn_from_feedback(self, feedback, *, verified):
        if not verified: raise PermissionError("Feedback must be independently verified before learning")
        weights=self.learner.update(feedback["model_losses"],verified=True)
        record={"feedback":feedback,"verified":True,"updated_weights":weights}
        self.shared_memory["feedback"].append(record); self.ledger.append("verified_feedback_learned",record)
        return weights

    def system_snapshot(self):
        return {"module_count":len(self.modules),"execution_order":self.execution_order(),
                "model_weights":dict(self.learner.weights),"learning_updates":self.learner.updates,
                "memory_counts":{k:len(v) for k,v in self.shared_memory.items()},
                "ledger_events":len(self.ledger.events),"ledger_head":self.ledger.head}
