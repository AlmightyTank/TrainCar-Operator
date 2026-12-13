# H.1.1 batch 4.2 — Length-based pricing and recovery
P: candidate only. No activation. Length-based pricing reference passes; finite recovery is constructive but practical duration and anti-repeat gates FAIL.

## HL-01 — Order-neutral millimeter pricing
Let S be HC-01 cumulative cents at integer nominal 20m acquisition positions, unchanged anchors. For nonnegative lifetime acquired length A in mm, q=floor(A/20000), r=A mod 20000, F(A)=S(q)+floor((S(q+1)-S(q))*r/20000). This is interpolation of the discrete prefix, not continuous integration. Quote sum(B_i*q_i)+F(A+sum(length_i*q_i))-F(A). All arithmetic exact, positive increments for selected weights, contiguous split/permutation telescopes even across nominal boundaries. At 20m-aligned positions F(A)=S(A/20000) exactly, no starter recalibration required for steam/C01. Genesis A=40000; one-time intro advances to60000 for25000c, no surcharge. Permanent issuance only advances A; sale never reduces A. Conversion candidate: charge successor base and surcharge on any positive incremental length (at least current 20m-equivalent surcharge as conversion service), do not credit shorter replacements; must define additional lifetime length accounting before approval to prevent free physical length gain. Manufacture settlement full surcharge on issued length; reservation/cancel does not advance A. Temporary recovery stock never issues length. Current live formulas unchanged. Migration before release must derive issued length from immutable history, never use current length after sales; fail closed on missing history.
[Source](acceptance/fixtures/h1142_length_reference.mjs), [results](acceptance/fixtures/h1142_length_results.json): 47/47 assertions, including aligned prefix, positive mm increments and split fixtures through 10^100, exact steam crossing and seven conserved ledgers.

## HL-02 — Mixed-fleet sensitivity
Seven profiles, normalized HS-01 rates and existing surcharge anchors, actual aggregate physical length, world-only eligibility, retained steam speed limit, interval net proxy, ideal repair, service potential only. Same limitations as HSR-02: no family research prerequisites, actual production/upgrade/contract/automation, full inventory or offline equivalence. Service capacity is not bankable work. All seven reach Earth 14–30d, steam exactly reproduces all 18 milestones. 
| Profile | Earth days | Moon days | Galactic days |
|---|---:|---:|---:|
| steam | 22.08 | 43.75 | 731.96 |
| freight | 20.83 | 41.17 | 688.58 |
| passenger | 20.58 | 39.71 | 645.33 |
| diesel | 21.54 | 42.96 | 723.42 |
| electric | 22.46 | 44.88 | 757.58 |
| services | 22.71 | 52.75 | 1099.21 |
| balanced | 25.63 | 51.17 | 863.79 |
Passenger Galactic improves from 519.79d to 645.33d, still below provisional 730d ±5% if that target is applied to all strategies. Service-heavy grows more slowly, 1099.21d, without actual service benefits. Do not force equal strategies; propose explicit strategy tolerance and actual service benefits validation in approval review. No evidence all profiles meet all windows. 
## HL-03 — Temporary non-owned recovery equipment
[Source](acceptance/fixtures/h1142_recovery_reference.mjs), [results](acceptance/fixtures/h1142_recovery_results.json): 40/40 assertions including finite funding, constructive whole-consist positive margin and speed, capped 15min ordinary assistance, fixed fallback independent of engine count, unique loan/work receipts, no loan length or cash, full-price issuance and return. First evaluate full-consist repair/refuel viability; do not isolate already viable consist. If severe, IF-04 conservative blocks funded at full current length-based quote. Candidate productive depot envelope earns only actual positive net from owned subset, fallback fixed at one genesis boxcar net 1803478c/h using temporary non-owned equipment; never multiplied by count. Loan is station-only, not normal gameplay, no ordinary cash, milestone, research, factory or travel income, no resale, no permanent basis. One loan per active recovery, unique work receipts, restricted balance capped to authorized package; reference test clears unused balance on settlement. Actual work proxy, not physical engine execution. Ordinary aid funding 15min plus restart validation; severe stock funding separate. 
| Scenario | Added blocks | Restricted funding hours | Ordinary aid minutes |
|---|---:|---:|---:|
| zero cash | 0 | 0 | 15 |
| depleted fuel | 0 | 0 | 15 |
| degraded | 0 | 0 | 15 |
| no cargo | 1 | 2 | 15 |
| million engines only | 160000 | 317606709 | 15 |
| million cargo | 120001 | 18939293 | 15 |
| astronomical viable | 0 | 0 | 15 |
| astronomical overload | 12000000000000000001 | 12578198850420804682891 | 15 |
**FAIL practical guarantee:** one engine no cargo now finite (2h +15min), million-engine case 317606709h, astronomical overload 12578198850420804682891h. Finite is not acceptable practical recovery. Repeatable fallback after deliberate disposal remains a possible incentive; unique receipts alone do not prevent new recovery episodes. No claim anti-repeat resolved. 
## HL-04 — Next design correction and approval gate
Recommend stop trying to finance a full conservative IF-04 expansion for pathological consists. Candidate alternative: explicit depot custody/reversible operating subset as a durable recovery state, nonowned emergency cargo module where no productive cargo exists, no physical milestone credit for module, restricted normal-cost work, and progressive paid reactivation of parked assets. Requires explicit owner approval because it changes original one-coupled-train operating contract; eventual full reactivation still needs proof. Alternative prevent new unviable discretionary commands while preserving manual control and rescue existing/imported states. No arbitrary reset or mandatory payment. Neither selected nor validated here. Keep HS-04 ordinary aid separate. Full runtime/actual mixed research, manufacturing, service ROI and anti-repeat gates remain open. I blocked. No engine, paid CI or deployment.

## H.1.1 batch 4.3
[HD-01–05](RECOVERY_DEPOT_AND_REACTIVATION.md): minimum productive depot reference succeeds; full reactivation and anti-repeat policy still open.
