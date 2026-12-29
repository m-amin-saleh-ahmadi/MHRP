# MHRP Singular Cognitive Core

The Singular Cognitive Core is MHRP's central coordination and learning layer. It borrows functional ideas from nervous systems—shared memory, specialized processing, feedback and executive control—without claiming software consciousness or equivalence to a human brain.

## Components
- Data ingress: source URI and provenance required for every observation.
- Shared memory: observations, hypotheses, decisions and verified feedback.
- Executive scheduler: deterministic dependency DAG; detects unknown dependencies and cycles.
- Specialist modules: hazard physics, exposure, vulnerability, cascading infrastructure, uncertainty, resilience and portfolio optimization remain bounded.
- Statistical learning: online exponential-weights ensemble updated only from independently verified model losses.
- Physical learning: physics residual gate evaluates conservation-law/PDE residuals against explicit tolerances; PINNs remain specialist solvers.
- Episodic audit memory: append-only JSONL events chained with SHA-256.
- Safety gate: incomplete modules, failed physics checks or missing validation keep decisions at screening_only. Human approval is additional, not a substitute for professional sign-off.

## Execution sequence
1. Ingest data with provenance.
2. Execute specialist modules in dependency order.
3. Fuse outputs and model weights in a shared context.
4. Evaluate physical residuals and validation state.
5. Produce traceable report, assumptions and warnings.
6. Accept independently verified feedback and update statistical weights.
7. Re-run affected downstream modules in the next cycle.

This is a tested orchestration foundation. It does not yet connect every website widget or remote repository to a live shared database, nor does it provide autonomous production training. Those require permissioned backend deployment, durable storage, identity/access controls, adapters and domain validation.
