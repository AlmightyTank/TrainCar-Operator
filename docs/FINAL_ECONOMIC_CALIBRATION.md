# H.1.1 — Final economic calibration and owner review
Status: owner-approved implementation design baseline, not runtime activation. Owner approved minimum productive recovery and viability guard on 2026-12-13. Earlier reference trials remain immutable historical evidence. Approved design precedence: this document and [approval matrix](BALANCE_V2_APPROVAL.md), [HR-01–04](RECOVERY_POLICY_APPROVAL.md), [HL-01–02](LENGTH_PRICING_AND_RECOVERY.md), [HC-01–04](COSMIC_CALIBRATION.md), [HS-01–03](SERVICE_AND_RECOVERY_CALIBRATION.md), [HT-01–04](TERRESTRIAL_CALIBRATION.md), [HP-01](STARTING_ECONOMY_AND_PRICING.md). Where an explicit later amendment differs, earlier proposal is historical, not a second executable ruleset.

## FE-01 — Approved design parameters
All monetary units cents, lengths mm, logical tick1s, exact integer arithmetic. No runtime activation.
| Parameter | Approved implementation baseline |
|---|---|
| Genesis | 100000 cash; L01+C01; 6000 coal; issued length A=40000; zero paid basis for genesis grants |
| Intro | Explicit one-time C01 25000, A+=20000; actual paid basis25000; no duplicate redemption |
| Purchase | Sum base prices plus F(A+issued length)-F(A); exact order-neutral prefix |
| Surcharge | HC weights per nominal 20m; HL interpolation at integer mm |
| Counter | Permanent newly issued length plus positive net conversion growth; never decrease on sale/cancel/shorter conversion; loan/custody/reactivation do not advance |
| Conversion | Successor base plus F(A+max(20000,positive length delta))-F(A), service premium at least20m; advance A only actual positive length delta; no refund, retain serial and actual paid basis. Approved but untested conversion-specific rule, requires integrity validation |
| Resale | floor(min(actual paid basis, unscaled base)*conditionBP/20000); preserve inherited eligibility |
| Upgrade | ceil(B*j/5)+ceil((F(A+20000)-F(A))/10) per unit per step j; no acquisition increment, existing factor and research gates |
| Cargo gross | C01–08 approved design rates in table below, full base capacity; CG-02 utilization/speed/condition and FC unchanged |
| Fuel/upkeep | Inherited ECO-03/LOCO/RS; coal1 diesel2 electric2 hybrid3 hydrogen4 fusion8 exotic16 cents/EU |
| Repair | 1 cent per restored vehicle-bp; existing hourly wear and maintenance priority |
| Maintenance/storage | C09 100 repair units/h and C10 10000 electric EU retained pending value test; no free energy or work bank |
| Research | Desk60 RP/h; C11 60RP/h; existing 138-node DAG, 8 FIFO, duration=cost in running seconds |
| Manufacturing | C12 50 work/h; work=max(1,ceil(B/250000)); kit ceil(3B/5)+full length surcharge; 8 FIFO; actual current quote at issuance, supplemental authorization or block; cancel releases reserve, no counter increment |
| Automation | Existing A01–06 permissions, consent, one discretionary action/10s, 32 plans/64 probes, hourly caps, reserve and no automatic sale |
| Recovery | HR-01–04: minimum productive service in 5–30 logical minutes, 15min aid target; custody exception and viability guard owner approved |
| Offline | Free 28800s per absence, existing high-water/cursor/consent; no mandatory network |
| Milestones | Original 18 physical thresholds, exact CC-02 frontier L18*2^k, no economic reward, no reset |
| Monetization | Existing H provisional cosmetic-only optional ads/premium, USD4.99 once candidate; separate owner/legal approval; no required payment |
| Release | Design approval recorded; engine, durability and integrated economy acceptance remain required before runtime release |

## FE-02 — Acquisition anchors
A is in mm; anchor nominal index multiplied by20000. Interpolate exact existing integer S prefix using HL-01. Constant positive tail.
| Nominal index | Acquisition mm | Surcharge cents per nominal20m |
|---:|---:|---:|
| 0 | 0 | 100000 |
| 10 | 200000 | 120000 |
| 100 | 2000000 | 450000 |
| 1000 | 20000000 | 2600000 |
| 10000 | 200000000 | 21750058 |
| 100000 | 2000000000 | 180000000 |
| 2003750 | 40075000000 | 350000000 |
| 19220000 | 384400000000 | 450000000 |
| 218500000 | 4370000000000 | 550000000 |
| 2730000000 | 54600000000000 | 600000000 |
| 375000000000 | 7500000000000000 | 800000000 |
| 473036523629040 | 9460730472580800000 | 1200000000 |
| 2067169608258905 | 41343392165178100000 | 2500000000 |
| 473036523629040000 | 9460730472580800000000 | 2100000000 |
All inherited stock physical/traction/speed/energy/capacity values unchanged except approved design C11/C12 service capacities and cargo/upgrade economics. Full catalog price and length:
| ID | Base cents | Length mm | V2 full-capacity revenue cents/s |
|---|---:|---:|---:|
| L01 | 500000 | 20000 | — |
| L02 | 2500000 | 22000 | — |
| L03 | 10000000 | 22000 | — |
| L04 | 50000000 | 24000 | — |
| L05 | 250000000 | 24000 | — |
| L06 | 1000000000 | 26000 | — |
| L07 | 10000000000 | 30000 | — |
| L08 | 100000000000 | 40000 | — |
| L09 | 1000000000000 | 50000 | — |
| C01 | 25000 | 20000 | 511 |
| C02 | 45000 | 18000 | 482 |
| C03 | 80000 | 20000 | 551 |
| C04 | 100000 | 22000 | 618 |
| C05 | 180000 | 24000 | 686 |
| C06 | 300000 | 22000 | 646 |
| C07 | 150000 | 24000 | 662 |
| C08 | 500000 | 26000 | 763 |
| C09 | 250000 | 20000 | — |
| C10 | 600000 | 22000 | — |
| C11 | 1500000 | 24000 | — |
| C12 | 5000000 | 30000 | — |

## FE-03 — Measured reference pacing
Steam control preserved all 18 crossings under length pricing. Count targets and Earth: 411, 2271, 14400, 64800, 432000, 1908000s; six terrestrial windows pass. Cosmic active control:
| Milestone | Seconds | Days |
|---|---:|---:|
| M01 | 2271 | 0.03 |
| M02 | 14400 | 0.17 |
| M03 | 64800 | 0.75 |
| M04 | 432000 | 5.00 |
| M05 | 1458000 | 16.88 |
| M06 | 1908000 | 22.08 |
| M07 | 3780000 | 43.75 |
| M08 | 6307200 | 73.00 |
| M09 | 9392400 | 108.71 |
| M10 | 11610000 | 134.38 |
| M11 | 12495600 | 144.63 |
| M12 | 13453200 | 155.71 |
| M13 | 14536800 | 168.25 |
| M14 | 15285600 | 176.92 |
| M15 | 16189200 | 187.38 |
| M16 | 29379600 | 340.04 |
| M17 | 34779600 | 402.54 |
| M18 | 63241200 | 731.96 |
F:1,2,10 reached 768.33, 804.67, 1095.50d; F:100 not reached in1200d. All twelve specified active windows met, galactic731.96d. Mixed length model:
| Profile | Earth d | Moon d | Galactic d |
|---|---:|---:|---:|
| steam | 22.08 | 43.75 | 731.96 |
| freight | 20.83 | 41.17 | 688.58 |
| passenger | 20.58 | 39.71 | 645.33 |
| diesel | 21.54 | 42.96 | 723.42 |
| electric | 22.46 | 44.88 | 757.58 |
| services | 22.71 | 52.75 | 1099.21 |
| balanced | 25.63 | 51.17 | 863.79 |
Seven conserving profiles and Earth windows. Galactic 730d applies to active steam reference, not a mandatory identical completion time across every strategy. Owner approved this design interpretation; retain measured variance. Passenger645.33d and services1099.21d remain sensitivity outcomes; no final mixed-fleet/service balance proof. Earlier failed candidate and sensitivity results remain in linked files; do not remove or change thresholds. 

## FE-04 — Evidence and outstanding gates
[Terrestrial reference](acceptance/fixtures/h11_terrestrial_results.json); [cosmic selected](acceptance/fixtures/h11_cosmic_selected.json); [length-based mixed](acceptance/fixtures/h1142_length_results.json); [service reference](acceptance/fixtures/h11_services_results.json); [anti-repeat](acceptance/fixtures/h115_recovery_results.json).
Actual candidate pricing and arithmetic executed; not Godot gameplay. 138 tech desk schedule uses exogenous world times; mixed fleet has world-only gates, no actual research purchase or manufacture output, upgrade settlement, contract or automation integration. Factory50/work divisor250000 and lab60 are approved design values, no actual queue or strategy ROI validated. Recovery funding/viability references are not actual 30-minute restart. Generalized mixed-fleet guard, fuel storage, custody partition, exact ledger and recapture, offline fault tolerance and anti-repeat across all commands need runtime implementation. No promise of practical full-consist reactivation. Remaining implementation refinements: corrective viability ordering, conversion integrity and actual service balance. Follow-up submission authorized; merge pending. Do not declare runtime gates resolved. No gameplay, paid services, Actions, deployment or commercial integration.

## Owner approval — 2026-12-13
Owner approval 2026-12-13: consolidated FE-01–04 parameters accepted as implementation baseline, including length pricing, conversion, service adjustments and diverse strategy timing interpretation. All runtime gates retained; no executable economy activated. Historical candidate wording above is superseded for design approval only.
