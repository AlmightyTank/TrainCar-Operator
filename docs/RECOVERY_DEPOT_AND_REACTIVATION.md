# H.1.1 batch 4.3 — Recovery Depot and progressive reactivation
P: candidate amendment, NOT active. Minimum productive service reference succeeds; guaranteed full reactivation and anti-exploit design gate remains open.

## HD-01 — Custody and operational boundary
Preserve ownership, immutable serials, condition, basis, acquisition history, earned achievements and saved original order. Candidate depot custody separates active subset from parked owned stock only in a dedicated recovery mode; no forced sale or deletion. This changes TCO-02/TS/OM/IF/ER and requires explicit owner approval. Normal mode remains one coupled train. Enter only on verified nonviability after full-consist repair/refuel/unload preview; viable ordinary deficits use HS-04, not productive depot. No movement of parked stock, normal-world distance, new milestone/entitlement, ordinary research, manufacture, contracts or ordinary cash during restricted depot operation. Owned physical length remains displayed separately from active length; no temporary loan length or new progression receipt. Parked costs suspended ONLY in depot custody, not normal operation. Persist custody partition and original ordering via exact serial ranges, no per-car enumeration; reject overlap/duplication, stale revisions and invalid transitions. Fuel shrink/discard requires existing ECO-03 rules, no automatic refunds; preserve existing pools in custody with explicit capacity accounting, unresolved full inventory fixture.

## HD-02 — Minimum productive service
[Reference](acceptance/fixtures/h1143_depot_reference.mjs), [results](acceptance/fixtures/h1143_depot_results.json). Steam/C01 aggregate reference, full-condition preview, full load at depot r20, select whole train if viable; otherwise select existing engines and up to10 cars per engine; if zero owned cargo, one temporary nonowned station boxcar with one owned engine. No permanent stock grant, no sale, no basis, no acquisition length. Actual engine-only fallback has finite minimum productive net, but requires separate exit policy below. Package repair for active stock, missing 60s fuel, startup reserve; credit=ceil(package/15) per60s, cap exact package, assistance recaptured from actual positive net after operating necessities. Funding time is not measured startup or full reactivation.
| Case | Active engines | Active owned cars | Parked engines | Parked cars | Aid minutes |
|---|---:|---:|---:|---:|---:|
| genesis zero cash | 1 | 1 | 0 | 0 | 15 |
| depleted fuel | 1 | 10 | 0 | 0 | 15 |
| degraded | 1 | 10 | 0 | 0 | 15 |
| no cargo | 1 | 0 | 0 | 0 | 15 |
| million engines | 1 | 0 | 999999 | 0 | 15 |
| million cargo | 1 | 10 | 0 | 999990 | 15 |
| astronomical viable | 100000000000000000000 | 1000000000000000000000 | 0 | 0 | 15 |
| astronomical cargo overload | 1 | 10 | 0 | 99999999999999999990 | 15 |
| astronomical excess engines | 1 | 1 | 99999999999999999999 | 0 | 15 |
All nine scenarios produce positive reference operating section and funding within15min, even huge counts. Not actual restart. General L01–09/C01–12 selection, condition/aux pools, full load and all service costs require additional proof.

## HD-03 — Progressive reactivation
Preview candidate aggregate ranges, repair and full fuel/operating buffer, positive projected margin and >=50% speed. Atomic restore existing serial ranges only if affordable from authorized restricted funds or voluntary cash and viable; no purchase surcharge or new acquisition length for already-owned stock. Return to original consist order at final rejoin. Do not auto-buy complement without consent; permanent new stock uses full current HL-01 price, issued length advances only on settlement. Reactivation may use large balanced groups rather than per-unit loops. Reference tests reject overload and insufficient repair funds without mutation; balanced 10-engine/100-car reactivation, astronomical balanced aggregate reactivation, counter unchanged. Fixture repair-only affordability is simplified; full fuel/reserve check required at runtime.
Pathological complement examples:
| Existing engines | Existing cars | Additional engines | Additional cars |
|---:|---:|---:|---:|
| 1 | 1000000 | 99999 | 0 |
| 1000000 | 0 | 0 | 10000000 |
| 1 | 100000000000000000000 | 9999999999999999999 | 0 |
| 100000000000000000000 | 1 | 0 | 999999999999999999999 |
Positive eventual whole-consist composition is constructive; funding may still be prohibitively slow. Do not claim full recovery within15min.

## HD-04 — Deliberate failure and emergency loan
[Guard reference](acceptance/fixtures/h1143_guard_reference.mjs), [results](acceptance/fixtures/h1143_guard_results.json). Candidate prevent voluntary purchases/sales/other mutations from destroying full-condition, funded steady-state viability; applies to manual and automation, no grandfathered bypass for new purchases. This changes OM-02/TS-04 manual overload policy and requires approval. Tested last cargo/engine sale, extreme overload/engine excess, stale command, viable purchase. Ordinary route/temporary damage or fuel deficit is not treated as deliberate violation; imported pathological states retain access. Rejecting unviable acquisitions is preferable to paying players for deliberately creating them, but cannot prove all contract/load/route/upgrade interactions. Depot receipt replay, capped credits, assistance withholding, no unrestricted cash transfer. One-lifetime loan-to-purchase experiment uses illustrative fixed quote solely to test receipt/cap mechanics, NOT actual selected price. It prevents repeated free loan issuance but creates a deadlock for a second legacy zero-cargo state; explicitly rejected as universal guarantee. Durable nonowned fallback with restricted actual work remains candidate. It does not mint stock or free length; can fund one full-price permanent car, but repeat-entry strategy advantage and arbitrary full reactivation still require proof. No arbitrary permanent denial of recovery.
## HD-05 — Acceptance and next gate
47/47 depot assertions, 16/16 guard assertions, nine positive operating-envelope scenarios; expected counterexamples counted as detection, NOT approval. No guarantee of practical full-consist reactivation, no integrated runtime receipt/fuel or generalized fleet test. Recommend owner decision: define recovery guarantee as restoring productive service while retaining all assets, with optional paced full reactivation and safe mutation guard, rather than guaranteeing immediate operation of every pathological consist. Requires explicit approval; no silent weakening of TCO-03/ER. Batch5 final package cannot activate V2 until policy decision and remaining mixed service gates resolved. I blocked. No gameplay implementation, Actions, paid service or deployment.
