# H.1.1 batch 4 — Manufacturing, research and recovery validation
Status P: candidate analysis, NOT activation. All inherited identifiers and live catalogs preserved. Batch 4 reference audit complete; balance approval blocked by service/freight recalibration and severe-recovery incentive defect. No claim of full gameplay validation.

## HS-01 — Vehicle-level economics
[Service reference](acceptance/fixtures/h11_services_reference.mjs), [results](acceptance/fixtures/h11_services_results.json). 126 family-level rows (21 families × levels 0–5), exact existing upgrade factors and base-step prices. Locomotive comparison uses conservative full 20 m/s target (20000 mm/s) at r30 with max fully loaded C01 support. Capital includes surcharge, full support stock and base upgrade cost. Car comparison assumes full-speed full-condition revenue and excludes extra traction capital. Thus not a matched-cash fleet trajectory; relative rankings indicate potential dominance, not a guarantee. Earth nominal acquisition counter used as common comparison position, not actual unlock availability (L07–09 remain gated).
| Family | Level 0 steady net cents/h | Capital cents | Ideal payback h |
|---|---:|---:|---:|
| L01 | 22038847 | 4550800453 | 207 |
| L02 | 73467779 | 14353504762 | 196 |
| L03 | 148861678 | 28712044289 | 193 |
| L04 | 200254650 | 38552759821 | 193 |
| L05 | 303098214 | 58354204546 | 193 |
| L06 | 608576148 | 117208594151 | 193 |
| L07 | 1219175555 | 242767882393 | 200 |
| L08 | 3052417655 | 682799646351 | 224 |
| L09 | 10196058607 | 2943778338244 | 289 |
| C01 | 1839579 | 350025000 | 191 |
| C02 | 2519974 | 350045000 | 139 |
| C03 | 3599969 | 350080000 | 98 |
| C04 | 5039974 | 350100000 | 70 |
| C05 | 7919964 | 350180000 | 45 |
| C06 | 12225549 | 350300000 | 29 |
| C07 | 5759954 | 350150000 | 61 |
| C08 | 17999919 | 350500000 | 20 |
| C09 | -61 | 350250000 | Service only |
| C10 | -51 | 350600000 | Service only |
| C11 | -91 | 351500000 | Service only |
| C12 | -151 | 355000000 | Service only |
C08 pays back in 20h versus C01 191h before engine costs, with lighter payload and only slightly longer length. C06/C05 also dominate. L02–L06 competitive versus L01 on modeled support, L07–L09 expensive but higher capacity; existing slowest vehicle still caps speed. Service cars not direct revenue: C09 at most 100 cents/h repair avoided vs60 upkeep and enormous acquisition cost, C10 storage (not free energy), C11 +10RP/h vs desk60, C12 capital savings only. Candidate maintenance improvement: capacity tied to existing owned wear demand, paid capital budget and no work banking; exact value not yet selected. C10 capacity 10000 unchanged pending refuel convenience test. C11 capacity candidate 60RP/h rather than10, not activated; compare actual benefit of lab acquisition/queue. C12 capacity50 recommended for further testing. No claim every family worthwhile.
Candidate ordinary gross rate at full base capacity = floor(511*lengthMm*premiumPct/2000000), preserves C01 calibration; other rates below, preserves cargo classes, payload, auxiliary costs. Distinct bounded length premiums reduce dominance; no actual mixed-fleet timing calibration. Candidate upgrade payment per step = existing ceil(B*j/5)+ceil(current marginal surcharge/10) per unit, no counter advance, charges incremental capacity instead of near-free upgrades. For locomotives power/energy upgrade same factor, service benefit separate; cap/efficiency and affordability need evaluation. Neither proposal activated.
| Cargo | Existing cents/s | Candidate cents/s | Premium % |
|---|---:|---:|---:|
| C01 | 511 | 511 | 100 |
| C02 | 700 | 482 | 105 |
| C03 | 1000 | 551 | 108 |
| C04 | 1400 | 618 | 110 |
| C05 | 2200 | 686 | 112 |
| C06 | 3400 | 646 | 115 |
| C07 | 1600 | 662 | 108 |
| C08 | 5000 | 763 | 115 |
Contract reward derives from ordinary rate; preserve FC-01/02 formulas, test reservation and contract-heavy progression. No automatic changes to infrastructure, base prices, genesis, fuel, upkeep or physical thresholds.

## HS-02 — Manufacturing and research
189 manufacturing comparisons (21 recipes × capacities5/25/50 × positions 1M/Earth/Galactic). Direct cost B+common surcharge; kit ceil(3B/5)+FULL surcharge, saves B-ceil(3B/5) only. Ideal seconds=ceil(work*3600/capacity), payback includes 150c/h factory upkeep, excludes lost revenue, wear, extra traction and time value. At position1M, factory costs 265367695c; C01 kit260382695c vs purchase260392695c, saving10000c. Work1: 720/144/72s; ideal factory payback 19163966/3823589/1911221s. L09 work40M: one factory at50 requires 2880000000s (~91 years), so existing work scaling unrealistic for a single advanced recipe; aggregated factories help but capital/throughput test mandatory. Recommend capacity50 as provisional, plus candidate work=max(1,ceil(B/250000)) (tenfold work reduction), no change yet; rerun all recipes with actual queue and cash before approval. Full surcharge means tiny manufacturing discount on cheap stock late; no untested alternative discount.
All 138 research nodes scheduled with exact integer generation, FIFO one head, full cost reserved then consumed once, parent completion and world eligibility using HC-02 measured world timestamps as exogenous inputs; no actual mixed train or research affecting progression. Desk-only, hypothetical +10 and +100RP/h complete all 138 by 29398740s; identical finish due to final M16 world gate (29379600s). Extra lab rate assumed available from genesis in sensitivity (not legal acquisition trajectory); desk-only schedule is valid against exogenous world timeline. RP cannot buy cash; RE-01–03 unchanged. A01–A06 permissions reviewed, no actual tier automation trajectory; existing opt-ins, epoch budgets, reserve, one discretionary command per10s unchanged. Test all six in runtime. 

## HS-03 — Acquisition counter and reservation correction
Candidate counter now advances only when new permanent stock is actually issued (including intro and paid recovery stock), not when manufacturing reserves or conversion replaces a serial. Conversion pays successor base + current marginal surcharge, no increment. Manufacture enqueues snapshot recipe and q with current quote reserve; at ready completion obtain exact current counter quote (all q contiguous), if difference positive require supplemental authorized funds or block; if negative release excess; re-quote bound revision, no implicit unauthorized debit. Cancel releases reserve, no issued positions; no price lock bypass via queue. This replaces HT-02 burn-on-cancel candidate, no live rule change. Full surcharge on completed manufacture, kit > half base resale. For a fixed acquired multiset, adding extra paid purchases then resale cannot reduce total expenditure: additional suffix surcharge positive, resale at most half original base; cancellation cannot move counter. Proof assumes identical starting/version, no interim operating income, no other credits. Conversion and assistance do not advance for free. Partial grants and eligibility bypass remain runtime test requirements. 
## HS-04 — Ordinary recovery candidate
[Recovery reference](acceptance/fixtures/h11_recovery_reference.mjs), [results](acceptance/fixtures/h11_recovery_results.json), [post-rescue reserve and exploit extension](acceptance/fixtures/h11_recovery_extension.mjs), [extension results](acceptance/fixtures/h11_recovery_extension.json). Prioritize full necessary repairs, existing compatible fuel, 60s startup replacement reserve and depot/unload options. Exact package P=repair+minimum missing fuel+restricted reserve-voluntary cash (clamp0). Credit per60s=ceil(P/15), cap P, no normal work, cash, stock or milestone reward; bind quote to state/revision and grant receipt; recompute only on genuine relevant change, no repeating package reward. Ordinary viable composition receives only repair/fuel/operating assistance, 15 cycles (or fewer for rounding), then explicit resume. Fuel not charged twice; recapture only actual utilized assistance, unused restricted fuel/reserve never cash. Proposed withholding from positive ordinary net after mandatory current operating expenses, max outstanding assistance; no negative balance, debt collection, forced payment or reset. Track assistance ledger separately, discretionary expansion only after eligible withholding; recapture cannot block operating necessities. Ordinary 15-minute reference funding achieved even at 10^20 engines; not proof of engine restart or repeated-failure economics. Full generalized pool and auxiliary calculation remains runtime fixture. Post-rescue package recalculates fuel and reserve for added stock before resume; do not credit unused grants.
## HS-05 — Severe recovery and explicit failed gate
If repaired fully loaded consist fails positive margin or minimum 50% speed, IF-04 conservative bound k yields viable 1L01+10C01 additions, retain original stock. No free permanent vehicles: purchase at full current common surcharge, restricted station work credits only toward exact rescue quote, no unrestricted cash, ordinary revenue, distance, research or milestone until actual paid issuance. Size-based experimental work rate=max(1,floor(existing count/11))*18359689 cents/h, no cash conversion, cap outstanding package, unique receipt and immutable counter. Reference tests below; severe work hours exclude 15-minute operating aid. Existing stock + paid additions meets steady speed/margin under tested steam-only cases.
| Deficit | Operating aid minutes | Added blocks | Restricted stock work h |
|---|---:|---:|---:|
| zero cash | 15 | 0 | 0 |
| depleted fuel | 15 | 0 | 0 |
| degraded engines | 15 | 0 | 0 |
| extreme overload | 15 | 120001 | 251 |
| excess operating expenses | 15 | 160001 | 344 |
| unprofitable composition | 15 | 1 | 1 |
| astronomical viable deficit | 15 | 0 | 0 |
| astronomical overload | 15 | 12000000000000000001 | 1661 |
**FAIL: size-based station work is exploitable.** Million-engine zero-cargo consist normal net -36101000000c/h but receives 1669060967301c/h restricted purchasing power, potentially rewards intentional failure. Full purchase cost and recapture alone do not prevent this. Severe recovery candidate rejected for activation. Proposed next correction: bound work credit rate by documented pre-deficit sustainable ordinary net, with small starter fallback, or depot service using actual owned cargo and paid support; test genuine pathological and deliberately inflated consists, establish finite practical recovery and prove no faster expansion from deliberate failure. Neither correction proven yet. Severe 251/344/1661h examples too long for practical ordinary recovery, and target 5–30min applies to ordinary deficits only. Guarantee of recovery without reset or payment remains binding; no arbitrary denial or permanent lock. Do not approve V2 until severe incentive and duration resolved. 

## HS-06 — Evidence and release status
199/199 service reference assertions, 42/42 recovery assertions, 19/19 extension assertions, total 260. Passing assertions include successful detection of a design defect, not passage of severe recovery acceptance. No actual manufacturing job settlement, full strategy trajectory, recovery restart or Godot runtime execution. Current C01-only terrestrial/cosmic calibration not transferable to other fleets until candidate rates/upgrade/service changes tested. Preserve all 18 milestone thresholds and eight-hour free offline cap. Explicit owner review required, v0.0I blocked. 

## H.1.1 batch 4.1
[Batch 4.1](MIXED_FLEET_AND_RECOVERY_REFINEMENT.md): retain HS-05 rejection, ordinary aid separate from severe depot candidate. Mixed-fleet results and remaining blockers recorded.

## Current design status
Historical HS candidate results remain evidence; approved FE/HR design supersedes them. See [final calibration](FINAL_ECONOMIC_CALIBRATION.md).
