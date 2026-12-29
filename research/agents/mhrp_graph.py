"""Bounded LangGraph orchestration scaffold for MHRP specialist workflows.

This module does not embed an LLM, API key, or autonomous external action.
Callers inject reviewed domain handlers. Each handler receives the accumulated
state and returns a dictionary of evidence-backed outputs.
"""
from __future__ import annotations

from typing import Any, Callable, TypedDict


class MHRPState(TypedDict, total=False):
    inputs: dict[str, Any]
    provenance: dict[str, Any]
    data_validation: dict[str, Any]
    physics_result: dict[str, Any]
    uncertainty_result: dict[str, Any]
    cascade_result: dict[str, Any]
    portfolio_result: dict[str, Any]
    audit_result: dict[str, Any]
    human_approval: bool
    status: str
    warnings: list[str]


Handler = Callable[[MHRPState], dict[str, Any]]

STAGES = (
    ("data_steward", "data_validation"),
    ("hazard_modeller", "physics_result"),
    ("uncertainty_analyst", "uncertainty_result"),
    ("cascade_analyst", "cascade_result"),
    ("portfolio_optimiser", "portfolio_result"),
    ("decision_auditor", "audit_result"),
)
REQUIRED_RESULT_FIELDS = ("evidence", "model_version", "assumptions", "warnings", "validation_status")
VALIDATION_STATES = {"validated", "screening_only", "not_validated"}


def validate_stage_result(stage: str, result: dict[str, Any]) -> dict[str, Any]:
    """Enforce traceable, typed-enough output from every specialist handler."""
    if not isinstance(result, dict):
        raise TypeError(f"{stage} must return a dictionary")
    missing_fields = [key for key in REQUIRED_RESULT_FIELDS if key not in result]
    if missing_fields:
        raise ValueError(f"{stage} missing required fields: {', '.join(missing_fields)}")
    if not isinstance(result["evidence"], list):
        raise TypeError(f"{stage}.evidence must be a list")
    if not isinstance(result["assumptions"], list) or not isinstance(result["warnings"], list):
        raise TypeError(f"{stage}.assumptions and warnings must be lists")
    if not str(result["model_version"]).strip():
        raise ValueError(f"{stage}.model_version must not be empty")
    if result["validation_status"] not in VALIDATION_STATES:
        raise ValueError(f"{stage}.validation_status is not an allowed state")
    return result


def build_mhrp_graph(handlers: dict[str, Handler]):
    """Build a sequential, inspectable graph from explicitly injected handlers.

    Required handlers: data_steward, hazard_modeller, uncertainty_analyst,
    cascade_analyst, portfolio_optimiser, decision_auditor.
    No default handler is a no-op: missing stages fail closed.
    """
    missing = [name for name, _ in STAGES if not callable(handlers.get(name))]
    if missing:
        raise ValueError("Missing required MHRP handlers: " + ", ".join(missing))

    try:
        from langgraph.graph import END, StateGraph
    except ImportError as exc:
        raise RuntimeError(
            "Install the optional agent environment from "
            "research/agents/requirements-agents.txt"
        ) from exc

    graph = StateGraph(MHRPState)

    for handler_name, output_key in STAGES:
        def make_node(name: str, key: str):
            def node(state: MHRPState) -> dict[str, Any]:
                result = handlers[name](state)
                return {key: validate_stage_result(name, result)}
            return node

        graph.add_node(handler_name, make_node(handler_name, output_key))

    for (current, _), (following, _) in zip(STAGES, STAGES[1:]):
        graph.add_edge(current, following)

    def final_gate(state: MHRPState) -> dict[str, Any]:
        required_outputs = [key for _, key in STAGES]
        missing_outputs = [key for key in required_outputs if not state.get(key)]
        if missing_outputs:
            return {
                "status": "blocked_incomplete",
                "warnings": ["Missing stage outputs: " + ", ".join(missing_outputs)],
            }
        if not state.get("human_approval", False):
            return {
                "status": "awaiting_human_approval",
                "warnings": ["No operational action is authorised by this workflow."],
            }
        return {"status": "reviewed_with_human_approval", "warnings": []}

    graph.add_node("approval_gate", final_gate)
    graph.add_edge(STAGES[-1][0], "approval_gate")
    graph.add_edge("approval_gate", END)
    graph.set_entry_point(STAGES[0][0])
    return graph.compile()
