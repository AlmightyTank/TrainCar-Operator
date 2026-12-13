# H.1 — Candidate balance revision V2
Status P, not approved, not active. Existing A–G rules and catalogs remain binding until explicit owner approval and versioned amendment. Calibration model is a 20m steam/boxcar proxy, not proof of viable mixed fleets. See [pacing](PROGRESSION_PACING.md) and [scaling](ECONOMIC_SCALING.md).

## BR-01 — Catalog treatment
Keep genesis 100000 cents, L01+C01, 6000 coal; preserve all base prices, physical stats, ordinary rates, fuel prices, upkeep and repair rates for the first candidate. Effective purchase prices change with lifetime issued acquisition position n, per ES2-01. First extra C01 at n=2 costs 125000 cents under calibrated 5x start, exceeding genesis cash: immediate-first-purchase target FAIL. Proposed exception: first paid C01 at original 25000 cents once per save, no resale above actual paid basis, count advances; rerun calibration after exception. Do not claim calibrated timing with exception. Alternative owner decision: raise starting cash to 125000 plus reserve; not selected. No direct rate change yet; revenue-only test too fast late and risks margins. All families use same schedule; no reset by family switching. Table sample quote cents for one purchase at n=2, 1000, Earth nominal and light-year nominal; no eligibility override.

| Family | Base cents | n=2 | n=1000 | n=2003750 | n=473036523629040 |
|---|---:|---:|---:|---:|---:|
| L01 | 500000 | 2500000 | 15000000 | 3250000000 | 9000000000 |
| L02 | 2500000 | 12500000 | 75000000 | 16250000000 | 45000000000 |
| L03 | 10000000 | 50000000 | 300000000 | 65000000000 | 180000000000 |
| L04 | 50000000 | 250000000 | 1500000000 | 325000000000 | 900000000000 |
| L05 | 250000000 | 1250000000 | 7500000000 | 1625000000000 | 4500000000000 |
| L06 | 1000000000 | 5000000000 | 30000000000 | 6500000000000 | 18000000000000 |
| L07 | 10000000000 | 50000000000 | 300000000000 | 65000000000000 | 180000000000000 |
| L08 | 100000000000 | 500000000000 | 3000000000000 | 650000000000000 | 1800000000000000 |
| L09 | 1000000000000 | 5000000000000 | 30000000000000 | 6500000000000000 | 18000000000000000 |
| C01 | 25000 | 125000 | 750000 | 162500000 | 450000000 |
| C02 | 45000 | 225000 | 1350000 | 292500000 | 810000000 |
| C03 | 80000 | 400000 | 2400000 | 520000000 | 1440000000 |
| C04 | 100000 | 500000 | 3000000 | 650000000 | 1800000000 |
| C05 | 180000 | 900000 | 5400000 | 1170000000 | 3240000000 |
| C06 | 300000 | 1500000 | 9000000 | 1950000000 | 5400000000 |
| C07 | 150000 | 750000 | 4500000 | 975000000 | 2700000000 |
| C08 | 500000 | 2500000 | 15000000 | 3250000000 | 9000000000 |
| C09 | 250000 | 1250000 | 7500000 | 1625000000 | 4500000000 |
| C10 | 600000 | 3000000 | 18000000 | 3900000000 | 10800000000 |
| C11 | 1500000 | 7500000 | 45000000 | 9750000000 | 27000000000 |
| C12 | 5000000 | 25000000 | 150000000 | 32500000000 | 90000000000 |

## BR-02 — Research, manufacture and service utility
All 138 nodes retain ID, world, RP cost, dependencies and running duration. Desk 60RP/h, C11 +10RP/h; audit DAG only, not reachability in actual economy. Advanced engines are still capped by slowest vehicle; provide power-per-cent and actual speed comparison before purchase. C02–08 distinct cargo, C09 maintenance, C10 electric storage, C11 RP, C12 production remain available with existing gates. No guaranteed ROI. Candidate factory capacity 50 work/h rather than 5 (RS-01/MF-02 amendment pending); test throughput versus 5, never silently activate. Reserve acquisition positions at queue enqueue, advance global counter permanently for reserved positions, never recycle on cancel. Kit quote per position cumulative 60% price rounded via prefix ceil; at completion consume reserved exact quote, allocate actual paid basis; cancellation returns money but burns positions (incentive/UX risk, owner review). No direct sale of kits. Manufacture cannot evade acquisition counter; recipe work unchanged initially. For every recipe baseline kit/work and candidate n=2 one-unit kit:
| ID | Old kit | Work | Candidate kit |
|---|---:|---:|---:|
| L01 | 300000 | 20 | 1500000 |
| L02 | 1500000 | 100 | 7500000 |
| L03 | 6000000 | 400 | 30000000 |
| L04 | 30000000 | 2000 | 150000000 |
| L05 | 150000000 | 10000 | 750000000 |
| L06 | 600000000 | 40000 | 3000000000 |
| L07 | 6000000000 | 400000 | 30000000000 |
| L08 | 60000000000 | 4000000 | 300000000000 |
| L09 | 600000000000 | 40000000 | 3000000000000 |
| C01 | 15000 | 1 | 75000 |
| C02 | 27000 | 2 | 135000 |
| C03 | 48000 | 4 | 240000 |
| C04 | 60000 | 4 | 300000 |
| C05 | 108000 | 8 | 540000 |
| C06 | 180000 | 12 | 900000 |
| C07 | 90000 | 6 | 450000 |
| C08 | 300000 | 20 | 1500000 |
| C09 | 150000 | 10 | 750000 |
| C10 | 360000 | 24 | 1800000 |
| C11 | 900000 | 60 | 4500000 |
| C12 | 3000000 | 200 | 15000000 |

## BR-03 — Other economic paths
PS-03 upgrades retain existing base-step prices provisionally; they do not increase length, condition or serial count beyond existing rules; evaluate whether capacity increase outcompetes purchase. Conversion charges max(successor base, current scaled successor quote) using a new acquisition position per converted vehicle, advances counter, preserves original serial and basis; no refund. Resale cap remains min(actual paid basis, unscaled base)*condition/20000, no reset. IF-01 optional upgrades unchanged, no speed-cap waste automation. FC rewards unchanged provisionally; contracts may accelerate growth; run contract-heavy sensitivity before approval. AU caps unchanged; quotes bind position and revision, candidates use exact scaled prices and operating reserve; all six tiers remain permission-gated. A01 cargo/refuel, A02 repair/budget, A03 expansion, A04 research/manufacture/upgrade, A05 logistics, A06 cosmic/recovery. No free automated bypass.
Recovery ER/IF: repairs/refuel first; assistance stock counts as issued, subsidy basis zero. Restricted package quotes use same scaling, assistance remains guaranteed, but late rescue cost may be impractical. Candidate recovery-only repair/refuel support and staged viable block rescue, dynamic work-credit rate proportional to required package with bounded time, capped to actual package, no ordinary cash. Exact rate not selected; cannot approve until deliberate failure exploit and all six deficit cases evaluated. No reset, ads or paid assistance. Free 8h unchanged.

## BR-04 — Activation and compatibility
Affected PS-02/03, ECO-01/02/03, TS-04, MF-01/02, UP-01/02, AU-02/03/04, ER-02/IF-04, SP-02, CP-03. New persisted global issued counter and reserved position intervals, immutable quote/version, canonical transaction order, no retroactive repricing. Pre-v2 saves preserve actual basis, seed counter from documented issued serial high-water and validated historical acquisitions where available; if insufficient history, owner migration decision required, fail closed not reset. All 21 families, 138 nodes, 21 recipes, six tiers and 18 thresholds preserved. Requires full genesis, diverse family trajectories, manufacturing and research settlement, contract/recovery exploit checks and explicit owner approval. H.1 candidate does not replace live rules.

## H.1.1 batch 2
[Terrestrial candidate](TERRESTRIAL_CALIBRATION.md) validates introductory purchase reference and order-neutral surcharge; manufacturing full surcharge proposal, no activated catalog change. First-purchase and mixed quote issues addressed in reference design, runtime/cosmic and other economy gates pending.

## H.1.1 batch 3
[HC-01–04](COSMIC_CALIBRATION.md) selected full terrestrial/cosmic surcharge schedule; provisional, service/recovery and activation pending.

## H.1.1 batch 4
[HS-01–06](SERVICE_AND_RECOVERY_CALIBRATION.md): candidate length-normalized freight rates, capacity50 factory and work reduction, revised counter/quote policy and ordinary recovery assistance. Severe size-based recovery rejected; advanced fleet calibration and final approval pending.

## H.1.1 batch 4.1
[HSR-01–03](MIXED_FLEET_AND_RECOVERY_REFINEMENT.md): productive depot envelope removes count-only credit in reference but zero-cargo recovery and whole-consist return unproven; seven mixed-fleet trajectories reveal passenger acceleration and service slowdown. No final approval.

## H.1.1 batch 4.2
[Batch 4.2](LENGTH_PRICING_AND_RECOVERY.md): proposed exact length interpolation, seven mixed profiles; finite rescue not practical at astronomical overload, no activation.

## H.1.1 batch 4.3
[Batch 4.3](RECOVERY_DEPOT_AND_REACTIVATION.md): candidate custody and viability guard; no final approval.

## Owner approval — 2026-12-13
Owner approved consolidated [FE-01–04](FINAL_ECONOMIC_CALIBRATION.md) as implementation baseline; earlier candidates superseded where explicitly amended. No runtime activation.
