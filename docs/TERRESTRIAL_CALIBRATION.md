# H.1.1 batch 2 — Order-neutral pricing and terrestrial calibration
Status P: proposed V2 terrestrial candidate; not active. Preserve genesis, one-time intro and all physical thresholds. Cosmic anchors beyond Earth not calibrated here.

## HT-01 — Order-neutral acquisition surcharge
Replace candidate ES2-01 proportional family-weight quote with fixed catalog component + common surcharge. Let F(n) be exact cumulative cents, piecewise linear marginal interpolation, same signed floor prefix form as ES2-01, endpoint weights now cents not hundredths. Q=sum positive quantities; total=sum(B_i*q_i)+F(n+Q)-F(n). Canonical sorted lines still used for serialization, not economic effect. Surcharge independent of family and allocation order, exact partition/permutation invariance for identical contiguous acquisitions at same starting counter and version. Genesis n=2; intro exception 25000 and advances to 3, foregoes surcharge once. No transaction-dependent rounding. Positive nondecreasing marginal anchors below; final tail held constant only for bounded terrestrial model. No artificial length cap. Quote binds revision, counter, catalog, ruleset, lines, eligibility, paid basis and command ID. Homogeneous and fixed-ratio mixed max affordable monotonic by positive increments. No price reset after sale/cancel. 
| Acquisition position | Marginal surcharge cents |
|---:|---:|
| 0 | 100000 |
| 10 | 120000 |
| 100 | 450000 |
| 1000 | 2600000 |
| 10000 | 21750058 |
| 100000 | 180000000 |
| 2003750 | 350000000 |
Family-specific pricing rejected for this candidate due to switching incentive; prior weighted mixed pricing rejected due to partition discrepancy. New surcharge may disproportionately favor expensive high-income cars; matched-capital fleet tests required. No claim all family balance is resolved.

## HT-02 — Cost allocation, manufacture and recovery
Total cash purchase invariant; per-vehicle actual basis must reconcile. Allocate common marginal surcharge to acquired units by canonical order within command, or exact proportional equal-per-unit split with deterministic residual serial order; choose canonical order for initial candidate. Individual basis may differ by partition; resale remains min(actual basis, unscaled base)*condition/20000. Because every ordinary acquired unit pays at least its unscaled base, resale cap unaffected by surcharge allocation; introductory unit actual base paid. Manufacturing candidate kit=ceil(3B/5) per unit plus FULL common surcharge, same acquisition position reservation and burn on cancellation, no scaled-surcharge discount; ensures no acquisition surcharge bypass, kit above half base resale. Conversion pays successor base plus full surcharge and consumes position. Restricted recovery assets advance counter but subsidized basis zero; assistance funding and time remain unresolved. All mixed purchase equivalence applies only to same transaction class, not a purchase versus discounted manufacture or intro. Do not activate until recovery and service pricing reviewed.

## HT-03 — Executed terrestrial calibration
[Reference](acceptance/fixtures/h11_terrestrial_reference.mjs), [results](acceptance/fixtures/h11_terrestrial_results.json). Run locally with Node.js; 15 finite anchor trials, score sum relative absolute timing deviations; best of tested grid, not global optimum. Genesis after explicit introductory purchase: L01+2 C01, cash75000, coal6000. Exact integer cash, mass, traction, power, revenue and upkeep remainders; one-second steps first hour, later hourly or chosen cadence, ideal full restoration at hourly wear cost, interval net fuel acquisition proxy. At each boundary buy ordinary C01 until 10 cars then repeated 1 L01+10 C01 with exact order-neutral cost, reserve and startup buffer estimate. No actual research queue, contracts, manufacturing or full automation, no mixed-family fleet beyond steam/boxcar. No exact fuel inventory capacity preflight or intra-interval startup proof. Logical operating time not calendar time. All measured ledgers conserved. 
| Target | Goal seconds | Selected seconds | Window |
|---|---:|---:|---|
| 10 vehicles | 450 | 411 | PASS |
| 100 vehicles | 2700 | 2271 | PASS |
| 1000 vehicles | 16200 | 14400 | PASS |
| 10000 vehicles | 64800 | 64800 | PASS |
| 100000 vehicles | 432000 | 432000 | PASS |
| Earth | 1814400 | 1908000 | PASS |
All six terrestrial timing windows met in active proxy. M01–06 physical crossing seconds 2271, 14400, 64800, 432000, 1458000, 1908000; M05 at 1M nominal vehicles differs from 100K count target. End Earth: 2005102 vehicles, 182282 engines, cash 3348119566010 cents, gross 518665100974111, expense 1023768668101, purchase spend 514293212840000; includes intro. 
| Sensitivity | 10 vehicles s | 100 vehicles s | Earth s |
|---|---:|---:|---:|
| active | 411 | 2271 | 1908000 |
| casual | 1201 | 32400 | 2048400 |
| passive | — | — | — |
| 75% utilization | 541 | 3021 | 2541600 |
| r30 | 411 | 2271 | 1908000 |
| 1000 block cap | 411 | 2271 | 1908000 |
| budget proxy | 32400 | 39600 | 1972800 |
| 30min cadence | 411 | 2271 | 1899000 |
Casual early targets fail; 75% utilization near upper Earth bound; passive no purchase does not progress; budget proxy starts only after 8h, not real A03 research. Keep failed cases; no claim casual early pacing or full runtime equivalence. 

## HT-04 — Integrity evidence and next gate
[Order-neutral source](acceptance/fixtures/h11_order_neutral_reference.mjs), [results](acceptance/fixtures/h11_order_neutral_results.json): 1842/1842 assertions, 1680 cross-family partition/permutation fixtures across eight positions, 147 kit guard fixtures, positive boundary and fixed-ratio affordability. Original 20 C01+2 L01 discrepancy eliminated: 59191518 cents in one or two batches under new curve. Mathematical telescoping proves same contiguous total for all sizes; fixtures do not prove runtime state/receipt behavior. Cosmic anchor fitting, frontier, high-value family dominance, actual service/automation, recovery, migration and approval still open. No engine or paid CI.

## H.1.1 batch 3
[HC-01–04](COSMIC_CALIBRATION.md) extends the same terrestrial anchors; selected active terrestrial crossings reproduced.
