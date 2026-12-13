# v0.0G — Technical architecture
R = inherited/requested requirement; P = proposed implementation choice or budget; O = unresolved validation. A–F IDs, formulas and catalog entries unchanged. G is specification only; I pins engine and creates project.

## TA-01 (P) — Module boundaries
Godot 4.x GDScript, Compatibility renderer candidate; pure portable core RefCounted/value types without SceneTree. Dependencies point consumer to provider; no reverse imports.

| Module | Allowed dependencies |
|---|---|
| exact | none |
| catalog | exact |
| state | exact, catalog |
| train | state |
| ledger | state |
| cargo | state, train, ledger |
| world | state, train |
| research | state, ledger |
| manufacture | state, train, ledger, research |
| recovery | state, train, ledger |
| automation | state, train, ledger, cargo, research, manufacture, recovery |
| gateway | train, ledger, cargo, world, research, manufacture, recovery |
| simulation | gateway, automation |
| codec | state, exact |
| storage | codec |
| offline | simulation, storage |
| presentation | simulation |
| renderer | presentation |
| ui | presentation, renderer |
| diagnostics | codec |
| bootstrap | offline, ui, diagnostics |

Exact owns immutable integer operations; catalog validates versioned definitions; state owns records/invariants; train owns ordered runs; ledger owns cash/reserves/receipts; cargo owns allocations/contracts; world owns permanent unlocks; research owns RP and authorization; manufacture owns jobs; recovery owns restricted balances. Automation returns intents, gateway validates and commits, simulation controls tick writer. Codec owns canonical encoding; storage owns durable generations; offline orchestrates same simulation. Presentation creates detached read models; renderer/UI consume them. Diagnostics reads redacted bounded records. UI sends intents through injected bootstrap interface, never obtains writable state. Domain functions take staged state and return deltas; no global singleton mutation. Proposed source roots src/core, src/application, src/platform, src/presentation, tests separate.

## TA-02 (R/P) — Lifecycle
Validate catalog and exact arithmetic, initialize platform storage, acquire single writer lease, restore validated checkpoint or explicitly create genesis, migrate detached copy, finish pending offline interval, initialize simulation and presentation, then enable input. Shutdown stops ingress, finishes current transaction, checkpoints and releases lease. Never silently create genesis on restore failure. Interfaces Gateway.submit(envelope)->receipt; Simulation.step(orderedIntents)->snapshot; Train.lookup(index)/lookupDistance(mm)/range; Codec.encode/decode; Storage.loadCandidates/commitGeneration; Offline.resume(now); Presentation.snapshot(revision). One writer main thread initially; optional worker via immutable messages only. Local camera and display settings separate from gameplay settings.

## TA-03 (R/P) — Security and diagnostics
Allowlisted commands/fields, bounded parsing and allocation, validate units, catalog/version, revision, ownership, eligibility, affordability and reservations. Reject malformed/unknown fields, no eval or executable deserialization. Diagnostic ring candidate 256 records, 2KiB each, codes/revision/tick and redacted details; no full save, personal identifiers, secrets, telemetry or remote reporting. Export only by explicit player action. SHA-256 detects corruption, not malicious local edits. No DRM, accounts or mandatory network. Fail atomically on resource exhaustion with actionable diagnostic and export.
See [arithmetic](EXACT_ARITHMETIC.md), [simulation](SIMULATION_ENGINE.md), [persistence](SAVE_PERSISTENCE.md).
