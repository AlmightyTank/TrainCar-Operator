# v0.0E — Automation
## AU-01 (R/P) — Permissions
Advanced policies disabled by default, explicit individual opt-in after research. Basic automatic loading and ECO-03 refuel available from genesis.

| Tier | Research | Additional permissions |
|---|---|---|
| 1 Assisted | A01 | Cargo utilization and fuel settings within ECO-03 |
| 2 Management | A02 | Repairs, maintenance priority, operating budget |
| 3 Expansion | A03 | Bulk engines/stock and composition targets |
| 4 Industrial | A04 | Research, manufacture, allowlisted upgrades/conversion |
| 5 Logistics | A05 | Contracts, optional infrastructure, ranked plans |
| 6 Cosmic | A06 | Authorized route selection, frontier expansion, recovery integration |

Manual override persists until re-enabled. No automatic sales, contract cancellation or fuel discard. Recovery and opt-in restricted worker available from genesis, independent of research.

## AU-02 (R/P) — Scheduler
After manual commands at tick boundary, priority: recovery/safety, operating reserve/refuel, repair, cargo, research, manufacture, contract, expansion, upgrade/conversion, infrastructure, route. Safety/refuel every tick, discretionary every 10 ticks, max one discretionary action, 32 candidates, 64 quotes. Normal ECO-03/OM-05 follows, no duplicate refuel. Research/manufacture work after motion/wear, output affects next tick. Contract acceptance before work. Stable policy ID tie-break, manual conflict suppresses automated action. Latest revision and command ID (save,tick,policy,ordinal); failure diagnostic and retry only after 60 ticks AND relevant state change or explicit re-enable. No recursion.

Fixed logical-hour epochs floor(tick/3600); global/per-policy caps, default discretionary zero. User reserve floor, max quantity, allowlist, composition target. Spendable=min(policyRemaining,globalRemaining,max(0,A-reserveFloor-operatingBuffer)); buffer=ceil(60s projected full fuel/upkeep), excludes reserved cash/restricted credit. Reservations count on enqueue, cancel does not restore quota, completion not counted again. Manual spend refreshes affordability. Stop all at next boundary, existing jobs retained until cancelled. Normal operating expenses remain mandatory.

## AU-03 (P) — Sustainable expansion
Exact candidate quantities from 1/10/100/1000/custom/max and repeated 1 L01+10 C01 block, limited by target deficit, affordability, user max. Multi-family batch atomic ECO-02/TS-04, never partial. Preview maximum-loaded mass, effective traction/power, OM-02 target/startup, full fuel and pool capacity, upkeep, CG-02 ordinary revenue with condition/utilization/reservations, research/manufacture goals and next physical milestone. Require positive target, speed ratio >= user threshold (default 5000 bp), positive ordinary steady margin after fuel/upkeep and conservative repair cost sum(vehicle count)/3600 cents/s; no assumed contract bonus or free repair. Fund reserve floor and 60s buffer, sufficient initial fuel or atomic paid prefill within caps. Rank by exact added length/cost cross multiplication, then margin, catalog ID, quantity. Finite bounded candidates, no assumed monotonicity of arbitrary mixtures, no count-proportional iteration. Unsafe plan rejected without mutation; no feasible plan diagnostic. H long-run simulation required.

## AU-04 (R/P) — Recovery
ER-01 standby stops discretionary spend and normal research/manufacture, preserves assets and deadlines. Opt-in worker uses ER-02 cycles and IF-04 package only within explicitly authorized scope, restricted ledger, no ordinary cash contribution without separate consent. No cash conversion or auto-sale. Resume only with ER-01 viability/fuel/upkeep checks, preserve original route and depot rules. Resource exhaustion leaves state unchanged. G persists policy/caps/epoch/cooldown/IDs/offline flags.
