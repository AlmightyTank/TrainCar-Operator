# TrainCar Operator — Master game design (v0.0A)

Status: v0.0A merged (PR #1). Requirements marked R express the requested design baseline; P values are proposals, not shipped or balanced mechanics. Later specifications may refine implementation without silently changing R requirements.

## Identity and audience
- TCO-01 (R): single-player, offline-first, 2D side-scrolling incremental tycoon. Accessible to casual idle-game players and railway enthusiasts; management depth is optional, not a prerequisite for basic growth. The player is a train operator, not a network dispatcher.
- TCO-02 (R): one ordered, continuous consist, including locomotives and non-powered cars. No independently operated fleets. Growth is visibly represented by additional rolling stock, not just an income multiplier. Buying or manufacturing vehicles appends them or inserts them by an explicitly valid placement rule. Reordering never duplicates or destroys stock.
- TCO-03 (R): transport cargo, earn net revenue, purchase vehicles, improve pulling capacity and operational efficiency, unlock new environments, repeat. No mandatory prestige, inventory wipe, forced bankruptcy reset or energy/lives gating. Temporary inefficiency may slow growth but a recovery path must exist.

## First session and onboarding
- TCO-04 (R): begin with one usable locomotive, one freight car and enough resources to perform the first expansion. Guided tutorial: inspect train and length, see revenue and costs, buy first car, understand power constraint, improve power, inspect Earth progress, learn save and idle operation. Tutorial can be skipped and revisited; no exclusive rewards for completing it.
- P: steam locomotive, boxcar, $1,000, $5/s initial net income, 10-vehicle first milestone, 20 m nominal vehicle length. No final prices, rates or durations are approved by this document.
- TCO-05 (R): active interaction provides optimization and optional contracts; unattended operation earns sustainable revenue under the same economy. Idle play never requires repeated clicks, and active play never requires continuous micromanagement. Clearly distinguish gross revenue, expenses and net income.

## Systems and interfaces
TCO-06 (R): all following systems contribute to a single authoritative train/economy state. Later owners specify formulas and catalog values; all UI actions must validate affordability, eligibility and capacity before settlement.

| System | Player decision | State and boundary | Owner |
|---|---|---|---|
| Locomotives | Add/upgrade distributed traction | Power, energy type, mass, speed limits; no extra fleets | B |
| Rolling stock | Buy, arrange, inspect, upgrade | Ordered quantities, lengths, mass, capacity and condition | B |
| Cargo | Choose profitable stock mix | Utilization, delivery revenue and throughput; no double payout | C |
| Contracts | Accept optional deliveries | Eligibility, progress, rewards, cancellation; no forced participation | C |
| Energy | Balance traction and fuel | Consumption and supply; recovery when depleted | B/C |
| Maintenance | Allocate upkeep | Condition, costs and operational penalties; no forced reset | B/C |
| Infrastructure | Unlock routes and environments | Track capability, terrain and transition eligibility | D |
| Research | Unlock capabilities | Prerequisites, cost, progress, permanent unlocks | E |
| Manufacturing | Produce train vehicles | Inputs, queues and output capacity; atomic stock receipt | E |
| Automation | Delegate purchases, upkeep and production | User-enabled rules, spending caps, priorities and stop controls | E |

Initial stock families: boxcars, hoppers, tankers, flatcars, container cars, refrigerated cars, passenger cars and service cars; steam, diesel, electric and speculative future traction. These are catalog proposals, not final stats. Maintenance and energy should be readable aggregate constraints rather than per-car chores. No safety-critical real-world railway simulator is implied.

## Earth and beyond
- TCO-07 (R): Earth encirclement is the first major campaign completion milestone. Track physical coupled train length, not distance traveled or number of loops driven. Use a fixed reference circumference; 40,075 km and 20 m nominal vehicles imply 2,003,750 equal-length vehicles, including locomotives. Mixed lengths must use their actual configured lengths. Threshold is inclusive. Exact distances and geometric conventions are finalized in D.
- TCO-08 (R): progression starts local, regional, national, continental, global, Earth encirclement; then lunar, planetary, solar-system, interstellar and galactic milestones. Beyond Earth is fictional railway engineering, not a promise of physically realistic orbital mechanics. Unlock new environments, technologies, cargo and infrastructure; retain vehicles, money, research and achievements across the transition. Earth completion does not require purchasing an expansion.
- P: lunar distance 384,400 km (19,220,000 nominal vehicles). All celestial milestones use fixed gameplay references; order, distances and pacing are D/H decisions. Circumferences and travel distances are distinct metrics, not interchangeable.

## Presentation and controls
- TCO-09 (R): continuously readable side-on train with animated scenery and track; scroll along the consist, select vehicles, inspect stats, jump to front/middle/rear or a specific index, and use bulk purchasing. Show total vehicle count, powered/unpowered counts, length, net income, operating constraints and next milestone. Rendering is a view, never a source of revenue or authoritative state. Menus include stock, engines, cargo, research, automation, world and settings.
- TCO-10 (R): Windows keyboard/mouse, Android touch, Web keyboard/mouse and touch where available. Responsive layout, accessible text scaling, non-color-only status cues, readable contrast, keyboard focus, reduced-motion setting and independent audio controls. Tutorial and purchasing must be usable without precision dragging. P: 44 logical pixel minimum touch targets and 4.5:1 normal text contrast; refine F. Art style and asset licensing unresolved.

## Technical identity
- TCO-11 (R): no designed maximum train length or prestige ceiling. Hardware limits are acknowledged: aggregate contiguous compatible stock into ordered segments; maintain exact counts and length independent of render floats, and split/merge segments without changing totals. Numeric representation must grow beyond native integer limits or report safe, explicit resource exhaustion; never wrap or silently truncate. Virtualize rendering to visible stock plus bounded overscan; camera navigation must not enumerate preceding cars. No per-vehicle node, tick or save record required for homogeneous millions/billions. Fragmented segment limits and compaction policies belong to G. Prices and bulk purchases must be deterministic and monotonic where their pricing policy requires it.
- TCO-12 (R): gameplay works without account, internet or paid service. Versioned persistent local saves, validated restore, recovery from corrupt/incompatible data, atomic or recoverable checkpoints and export/import where supported. Offline catch-up uses elapsed time, stored state, bounded work and explicit cap; no negative time rewards or duplicate settlement; clock changes must not erase progress. Browser storage can be evicted; warn and support backup. Exact cap, arithmetic, storage mechanisms and migration policy belong to G/E.
- TCO-13 (R): Godot 4.x / GDScript; target Windows, Android and Web. Pin and verify a compatible release in I; avoid native-only dependencies without a Web alternative. Platform capability differences cannot remove the core loop. P: 60 FPS target, p95 frame time <=16.7 ms on declared reference devices, bounded visible renderer; stress at 10^6 and 10^15 logical vehicles with fixed segment counts. G defines reference hardware, workloads and memory budgets; I verifies exports. Targets are not measured results.

## Commercial policy and scope
- TCO-14 (R): all gameplay/worlds available free; optional rewarded ads and optional one-time premium may be investigated later. No mandatory/interstitial ads, paywalled worlds, forced online checks, energy restrictions or pay-to-skip requirements. Declining or losing ad access does not block progress. No SDK, billing, telemetry or paid service during planning. H determines pricing, reward limits, privacy and platform policy review.
- TCO-15 (R): initial scope is one persistent single-player train; no multiplayer, PvP, fleet dispatch, real-time railway signaling simulator, licensed real-world brands, mandatory accounts, server economy, blockchain or live-service dependence. No gameplay implementation, CI, deployment or commercial integration in A. Later changes require documented owner approval.

## Success and failure states
Earth completion is a celebrated checkpoint, not a terminal screen. Cosmic milestones continue on the same save. Insufficient funds or traction rejects/limits an action with an explanation; operating deficits have an explicit recoverable mode designed in C. A save error preserves the last known valid checkpoint. No forced reset to recover from ordinary gameplay constraints.

See [decisions](DECISIONS.md), [roadmap](ROADMAP.md) and [acceptance](ACCEPTANCE.md).

## v0.0B refinement candidate
See [train simulation](TRAIN_SIMULATION.md), [rolling stock](ROLLING_STOCK.md), [locomotives](LOCOMOTIVES.md), [operating mechanics](OPERATING_MECHANICS.md) and [B acceptance](acceptance/V0.0B_ACCEPTANCE.md). No inherited requirement is superseded.

## v0.0C refinement candidate
See [economy](ECONOMY.md), [cargo](CARGO_SYSTEMS.md), [contracts](FREIGHT_CONTRACTS.md), [pricing](PRICING_AND_SCALING.md), [recovery](ECONOMIC_RECOVERY.md) and [C acceptance](acceptance/V0.0C_ACCEPTANCE.md). B merged PR #2; preserve all inherited IDs and normal operating formulas. C standby is a separate mode.

## v0.0D refinement candidate
See [world progression](WORLD_PROGRESSION.md), [Earth](EARTH_CAMPAIGN.md), [cosmic](COSMIC_CAMPAIGN.md), [environments](ENVIRONMENTS.md), [infrastructure](INFRASTRUCTURE.md) and [D acceptance](acceptance/V0.0D_ACCEPTANCE.md). C merged PR #3. IF-04 explicitly refines ER-02 rescue package; normal operating and economic formulas unchanged.

## v0.0E refinement candidate
D merged PR #4. See [research](RESEARCH_SYSTEM.md), [tree](TECHNOLOGY_TREE.md), [upgrades](UPGRADE_SYSTEM.md), [manufacturing](MANUFACTURING.md), [automation](AUTOMATION.md), [offline](OFFLINE_PROGRESSION.md) and [E acceptance](acceptance/V0.0E_ACCEPTANCE.md). A–D formulas preserved.

## v0.0F refinement candidate
E merged PR #5. See [visual design](VISUAL_DESIGN.md), [stock art](ROLLING_STOCK_ART.md), [environment art](ENVIRONMENT_ART.md), [UI](UI_DESIGN.md), [navigation](TRAIN_NAVIGATION.md), [accessibility](INPUT_ACCESSIBILITY.md), [tutorial](TUTORIAL_UX.md) and [F acceptance](acceptance/V0.0F_ACCEPTANCE.md). All authoritative A–E values and contracts preserved.

## v0.0G refinement candidate
F merged PR #6. See [architecture](TECHNICAL_ARCHITECTURE.md), [arithmetic](EXACT_ARITHMETIC.md), [storage](AGGREGATED_TRAIN_STORAGE.md), [simulation](SIMULATION_ENGINE.md), [commands](COMMAND_PROTOCOL.md), [persistence](SAVE_PERSISTENCE.md), [offline](OFFLINE_SETTLEMENT.md), [platforms](PLATFORM_ARCHITECTURE.md), [budgets](PERFORMANCE_BUDGETS.md) and [G acceptance](acceptance/V0.0G_ACCEPTANCE.md). A–F formulas and IDs preserved.

## v0.0H refinement candidate
G merged PR #7. See [balance](BALANCE_DESIGN.md), [simulations](ECONOMIC_SIMULATIONS.md), [monetization](MONETIZATION.md), [release acceptance](RELEASE_ACCEPTANCE.md), [implementation roadmap](IMPLEMENTATION_ROADMAP.md). Proposed changes are not amendments. Existing A–G values unchanged; pacing and full runtime validation remain open.
