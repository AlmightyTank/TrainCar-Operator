# H.1.1 batch 4.1 — Recovery exploit resolution and mixed-fleet recalibration
P: candidate reference work; no activation or owner approval. Audit complete, design gate NOT passed.

## HSR-01 — Productive envelope and residual recovery blocker
Reject HS-05 size-only station credit. Candidate restricted depot service uses actual owned productive subset, with no main-world movement, permanent issuance, research, manufacture, distance, or milestone reward. Depot custody of nonselected stock is a candidate amendment to TCO-02/OM/IF/ER; not legal under existing normal-mode coupling/engine-cost rules. Requires explicit approval. Never suspend normal cost for the same moving train. Steam-only reference selects at most 12 C01 per operating L01, charges full fuel/upkeep/repair and limits work credits to positive actual net; additional cap from verified prior sustainable operating net if available. No historical cap sourced from count alone. No new free vehicles. Ordinary full-consist repair/refuel assistance remains HS-04, not subset selection. Current envelope calculation uses full-condition repaired stock and does not model actual service operations or historical records. Exact capped assistance funding, recapture and receipts remain required.
[Source](acceptance/fixtures/h1141_recovery_reference.mjs), [results](acceptance/fixtures/h1141_recovery_results.json): 41/41 assertions. Previous million-engine-only credit 1669060967301 cents/hour becomes zero. One-car income unchanged by adding inactive engines; unpowered surplus cargo cannot exceed one-engine capacity.
| Case | Selected engines | Selected cargo | Net cents/h | Funding cycles |
|---|---:|---:|---:|---:|
| zero cash | 1 | 1 | 1803478 | 15 |
| depleted fuel | 1 | 10 | 18359689 | 15 |
| degraded engines | 1 | 10 | 18359689 | 15 |
| overload | 1 | 12 | 22038847 | 15 |
| engine-only excess | 1 | 0 | 0 | 15 |
| excess engines with cargo | 1 | 1 | 1803478 | 15 |
| astronomical overload | 1 | 12 | 22038847 | 15 |
| astronomical viable | 83333333333333333334 | 1000000000000000000000 | 1836570583333333333333309266 | 15 |
FAIL: engine-only case produces zero net, cannot fund required positive-price car under strict no-grant policy. Fifteen-cycle aid calculation is not whole-consist recovery. Even astronomically viable case can be over-isolated by this selector; full-consist viability must be evaluated first. Need explicit candidate bounded fallback for no productive stock, with no repeatable permanent grants, no cash conversion, and durable recapture or temporary non-owned depot equipment; demonstrate eventual return to whole-consist operation. Neither selected nor proven. No player reset or payment mandatory. Size-only exploit eliminated in this arithmetic envelope, not full recovery guarantee.

## HSR-02 — Mixed-fleet reference
[Source](acceptance/fixtures/h1141_mixed_reference.mjs), [results](acceptance/fixtures/h1141_mixed_results.json). Seven genesis-based profiles, existing HT/HC surcharge anchors unchanged. Candidate HS-01 cargo rates, actual aggregate mass, length, traction, power, 20000 mm/s cap from retained steam, fuel expenditure, upkeep, hourly paid restoration net of maintenance capacity, candidate lab60 and factory50 capacity. World gates enforced using physical milestones; family research prerequisites NOT enforced. First hour one-second settlement, then hourly interval net proxy. No complete fuel inventory/preflight, actual upgrade purchase, research queue, manufacture output, contract, automation, or offline equivalence. Work is accumulated *potential*, not bankable gameplay work; no stock issued by factory in this reference. No per-vehicle allocation. All seven cash ledgers reconcile. 
| Profile | Earth days | Moon days | Galactic days |
|---|---:|---:|---:|
| steam | 22.08 | 43.75 | 731.96 |
| freight | 20.13 | 39.88 | 669.08 |
| passenger | 17.25 | 32.46 | 519.79 |
| diesel | 18.58 | 37.33 | 638.29 |
| electric | 19.92 | 40.04 | 684.29 |
| services | 22.29 | 50.42 | 1030.63 |
| balanced | 23.67 | 47.50 | 808.75 |
Steam control exactly reproduces HC physical crossings. Passenger reaches Galactic 519.79 days, services 1030.63 days; both far from 730-day target. Existing normalized length premium reduces per-car income discrepancy but differing lengths, mass, engine ratios and support proportions still change acquisition count versus physical progress. No claim of all pacing windows met. Recommend next candidate testing: common surcharge per nominal length-equivalent issued unit rather than per vehicle (integer mm, order-neutral telescoping), passenger occupancy/contract sensitivity, actual research-gated procurement and paid service output; could require recalibration of all anchors and intro exception. Not activated. Do not simply force equal playstyles or remove optional service benefits. 
## HSR-03 — Release gate
Reference scripts/results committed. Remaining specification blockers: guaranteed zero-cargo rescue and whole-consist return with anti-repeat proof, candidate mixed fleet pacing (including passenger), service value and actual manufacture settlement, research dependencies, upgrade and automation policy validation. Full Godot runtime acceptance still pending. No new branch/PR, Actions, paid service, deployment or gameplay. Existing PR #8 merged; changes await owner-approved submission path. I blocked.

## H.1.1 batch 4.2
[HL-01–04](LENGTH_PRICING_AND_RECOVERY.md) tests length-based surcharge and temporary recovery equipment; practical severe recovery and anti-repeat remain open.
