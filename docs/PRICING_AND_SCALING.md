# v0.0C — Pricing and scaling
## PS-01 (P) — Candidate catalog prices
Base purchase price B in integer cents; existing catalog IDs and prerequisites unchanged.

| ID | Base cents |
|---|---:|
| L01 | 500000 |
| L02 | 2500000 |
| L03 | 10000000 |
| L04 | 50000000 |
| L05 | 250000000 |
| L06 | 1000000000 |
| L07 | 10000000000 |
| L08 | 100000000000 |
| L09 | 1000000000000 |
| C01 | 25000 |
| C02 | 45000 |
| C03 | 80000 |
| C04 | 100000 |
| C05 | 180000 |
| C06 | 300000 |
| C07 | 150000 |
| C08 | 500000 |
| C09 | 250000 |
| C10 | 600000 |
| C11 | 1500000 |
| C12 | 5000000 |

## PS-02 (P) — Fixed per-family price
Considered linear marginal increases (quadratic total, slows scale), polynomial increases (worse asymptotics), exponential increases (digit growth and hard progression wall), and tier-based pricing (discontinuous, difficult bulk equivalence). Select constant marginal cost per unlocked family, with tier differences in catalog base prices, not count-dependent inflation. Price per unit=B, cost(q)=q*B. Lifetime count tracked for stats only; sell/rebuy never lowers quote. Max affordable=floor(available discretionary cash/B), subject to legal placement, eligibility and resource budget; zero if locked. Presets 1,10,100,1000,custom,max. Atomic quote binds revision/catalog version and exact quantity; stale quote rejected, no partial buy unless explicitly requested max. O(1) big-integer multiplications/divisions, not per vehicle. Same fixed price and no intervening mutations imply exact bulk/sequential equality. UI previews net cost, resulting count/length/power.

## PS-03 (P) — Upgrades, conversion and resale
For level step j=1..5, cost per vehicle=ceil(B*j/5); multiple steps sum, multiplied by q. Same-family level and eligibility follow B. Conversion along LOCO-02 successor path costs successor B per vehicle; old paid basis retained plus conversion payment, level reset to 0, condition and serial preserved; no implicit refund. Preview length/mass and fuel compatibility; reject if pool shrink would discard without consent. Each vehicle's paid basis is actual cash acquisition+upgrade+conversion or documented manufacturing cost allocation, genesis zero. Resale per unloaded unreserved vehicle=floor(min(paidBasis, current catalog base)*condition/20000), max half base; no return of fuel, no last locomotive sale. Multiply per-vehicle floor by q, keep basis in segment equality key, retain when moved; no profit loop. Manufacturing E may allocate verified paid inputs per output; proposed minimum paid input cost ceil(B*3/5) per unit, no cash grant from production, resale never exceeds half base even if manufactured. E may change minimum only with arbitrage proof. Research/infrastructure quotes positive integer cents, prerequisite, revision and unique receipt; reserve/consume/release via ECO-02, no partial unlock. No automatic paid purchases without E opt-in.

## PS-04 (P/O) — Pacing and viability
Starting balance 100000, C01 25000, first buy immediately possible. At steady full speed one C01 yields 511 cents/s, L01 coal costs 10 cents/s and upkeep 120 cents/h: net average 500.9667 cents/s before repair, consistent with A's approximate $5/s proposal. Initial acceleration, fuel purchase timing, wear and contracts change actual results. Proposed elapsed active-equivalent targets: first 10 vehicles 5–15 min, 100 vehicles 30–90 min, 1000 within 1–3 days, Earth 30–90 days, lunar 3–6 months, cosmic long-tail thereafter; H must simulate and revise, not guaranteed. Constant marginal prices allow proportional expansion: repeat a viable composition, energy and route capacity scaling linearly; if each block has positive net flow and positive traction/speed, repeated blocks preserve ratios except integer rounding and bounded tick overhead. No count-driven inflation. Example 1 L01+10 full C01 has mass 680000 kg, resistance 13600 N, target 20000 mm/s, revenue 5110 cents/s at full condition, fuel 10 cents/s, upkeep 300 cents/h; block purchase 750000 cents. Repeating block yields positive margin at arbitrary integer scale if compatibility and fuel maintained. No proof that every composition or cosmic route is viable: D must specify adapters and route constraints; H must simulate actual pacing, unlock costs, fuel storage and automation. Numeric storage G, final values H.
