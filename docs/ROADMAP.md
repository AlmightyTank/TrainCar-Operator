# Planning roadmap

Each slice depends on review/merge of its predecessor. Status is not equivalent to runtime validation. Do not create duplicate branches or PRs. Reuse existing work, audit baseline, update requirement traceability and decision register, and provide evidence before requesting review.

| Slice | Deliverables and exit gate | Status |
|---|---|---|
| v0.0A — Game Identity & Master Design | Five linked documents, TCO-01–15 and acceptance mapping; owner review | Merged (PR #1) |
| v0.0B — Train Simulation & Rolling Stock | Ordered consist model, stock catalog, traction/weight/speed/energy/condition formulas, placement and invariants, golden fixtures | Merged (PR #2) |
| v0.0C — Economy & Cargo Systems | Currency, deterministic ledger, cargo throughput, contracts, costs, bulk prices/refunds, deficit recovery and balance fixtures | Merged (PR #3) |
| v0.0D — World & Cosmic Progression | Fixed physical length thresholds, milestone unlock dependencies, environment catalog, Earth transition and persistence tests | Merged (PR #4) |
| v0.0E — Research, Upgrades & Automation | Research DAG, manufacturing recipes/queues, automation rules and spending caps, offline earning policy and fixtures | Merged (PR #5) |
| v0.0F — Visual Design & User Interface | Side-scrolling art/asset plan, virtualized navigation, responsive screen layouts, accessibility and input acceptance | Merged (PR #6) |
| v0.0G — Technical Architecture & Persistence | Exact large-number representation, deterministic tick/aggregation, command contracts, save schema, migrations, offline catch-up, performance budgets and test plan | Merged (PR #7) |
| v0.0H — Balance, Monetization & Acceptance | Progression simulations, economy pacing, fair optional monetization proposal, privacy/platform review and consolidated release gates | Baseline merged (PR #8); H.1.1 approved design follow-up pending merge |
| v0.0I — Repository & Project Foundation | Pinned Godot/GDScript project, local test harness, Windows/Android/Web export setup, dependency/license inventory and local smoke-test evidence | Pending |

A–H are specification-only; I is foundation implementation, not gameplay. After I: v0.1 core simulation; v0.2 rolling stock; v0.3 economy; v0.4 visual environments; v0.5 research; v0.6 automation and offline; v0.7 Earth; v0.8 Beyond Earth; v0.9 balance/optimization; v1.0 release. These implementation phases are provisional and will be decomposed after planning.

No GitHub Actions, paid services, deployment or commercial integration authorized by A. Subsequent slices require explicit authorization for cost-bearing services. Completion reporting: approved merged slices / 9; no credit for draft, open PR or unverified work.

H.1 — Economic Rebalancing & Progression Pacing: historical candidate references retained; H.1.1 approved design supersedes candidate parameters. H.1 is a refinement of H, not a tenth denominator milestone.

H.1.1 batch 2: order-neutral pricing and terrestrial reference candidate committed; batch 3 cosmic/frontier, batch 4 services/recovery, batch 5 approval remain. I blocked.

## H.1.1 batch 3
H.1.1 batch 3 cosmic/frontier reference and specification committed. Batch 4 manufacturing/research/recovery, batch 5 final approval remain. I blocked.

## H.1.1 batch 4
H.1.1 batch 4 service and recovery reference audit committed; severe recovery incentive defect and mixed-fleet/service recalibration remain design blockers. Batch 5 approval package must retain these failures; I blocked.

## H.1.1 batch 4.1
H.1.1 batch 4.1 reference audit committed; severe recovery guarantee and mixed-fleet pacing remain open. Batch 5 cannot approve V2 while these gates remain; I blocked.

## H.1.1 batch 4.2
H.1.1 batch 4.2 reference audit committed. Practical severe recovery and anti-repeat proof still block final approval; length-based candidate pending review. I blocked.

## H.1.1 batch 4.3
H.1.1 batch 4.3 depot reference committed. Owner decision needed on minimum productive recovery vs full-consist guarantee and mutation restrictions; I blocked.

## Owner approval — 2026-12-13
H.1.1 design approved by owner 2026-12-13; final branch submission and merge pending. I may start after approved specification merge; runtime economy acceptance remains later implementation work. H refinement does not alter nine-slice denominator.

## Current submission status
Owner authorized follow-up PR on existing branch. Historical batch statuses above describe their original gates, not current approval status. v0.0I may begin after specification merge; integrated economy and release gates remain mandatory. See [audit](acceptance/V0.0H11_DOCUMENTATION_AUDIT.md).


## v0.0I current status
Foundation candidate: Godot 4.8-stable, Compatibility, local harness, platform presets and safe placeholder. PR pending; runtime acceptance blocked until pinned engine and platform tools run. H.1.1 merged PR #9; no changes to approved Balance V2.
