# Decision register

R = owner-requested baseline, documented for review; P = provisional proposal; O = unresolved. No P or O item is an approved balancing rule. Amend with date, rationale, affected requirement IDs and owner approval; preserve superseded history.

| ID | Status | Decision / rationale | Owner slice |
|---|---|---|---|
| DEC-01 | R | One continuous train; no separate fleets or forced prestige (TCO-02,03,08). | A |
| DEC-02 | R | Earth first, then cosmic expansion; physical length rather than travel distance (TCO-07,08). | A |
| DEC-03 | R | Offline-first single-player, Godot 4.x/GDScript, Windows Android Web (TCO-01,12,13). | A |
| DEC-04 | R | Aggregated simulation and virtualized rendering, no design cap (TCO-09,11). | A |
| DEC-05 | R | Optional monetization only, all worlds free, no mandatory ads/energy gating (TCO-14). | A |
| DEC-06 | P | Steam locomotive + boxcar, $1,000 cash, $5/s net, 10-vehicle tutorial target (TCO-04). | B/C/H |
| DEC-07 | P | Nominal 20 m vehicle, 40,075 km Earth reference, 384,400 km lunar reference (TCO-07,08). | B/D |
| DEC-08 | O | Traction, speed, energy/condition curves and stock catalog; placement of distributed power (TCO-06). | B |
| DEC-09 | O | Currency precision, pricing, throughput, contract cancellation, deficit recovery (TCO-05,06). | C |
| DEC-10 | O | Cosmic order, fixed thresholds, track unlocks, environment pacing (TCO-07,08). | D |
| DEC-11 | O | Research costs, automation policies, manufacturing and offline cap (TCO-06,12). | E/G |
| DEC-12 | O | Art style, resolution, audio, UI and accessible input implementation (TCO-09,10). | F |
| DEC-13 | O | Exact numeric representation, segment limits, save durability, clock policy and export/import (TCO-11,12). | G |
| DEC-14 | P | 60 FPS, p95 <=16.7 ms, 10^6/10^15 logical vehicles, 44 logical pixel touch targets, 4.5:1 contrast (TCO-10,13). | F/G/I |
| DEC-15 | O | Optional ads/premium feasibility, prices, privacy, store policies, licensing (TCO-14). | H/I |
| DEC-16 | O | Exact engine version, reference hardware, browser/device matrix and build tools (TCO-13). | G/I |
| DEC-17 | R | A is documentation-only; no CI, paid services, deployment or commercial integrations (TCO-15). | A |
| DEC-18 | O | License and release distribution terms; do not assume a public repository grants reuse rights. | I |

No mandatory reset, forced online service or paid world may be introduced through a balancing decision.

## v0.0B refinement candidates (preserve original decision history)
- DEC-19 (P): abstract traction, power, resistance and speed model; additive distributed engines, no coupler force simulation (DEC-08, OM-01–02). H balance.
- DEC-20 (P): nine locomotive and twelve stock families, versioned catalog and five upgrade levels (LOCO-01, RS-01). C/D/E/H refine.
- DEC-21 (P): typed energy pools, full-output tick demand, deterministic wear and repairs (OM-03–04). C/E/G resolve costs, initial fuel and batching.
- DEC-22 (P): immutable serial intervals and exact integer aggregates, order-statistic index candidate (TS-01–05). G chooses numeric/storage implementation.
- DEC-23 (O): C owns transaction prices, initial cash/fuel, deficit recovery; D owns mixed-era track adapters; E owns research and manufacturing; H approves pacing. DEC-08 is specified as a candidate, not final balance.

## v0.0C candidates
- DEC-24 (P): integer cents, atomic cash/reservations and fuel pricing (ECO-01–04); G durability.
- DEC-25 (P): typed continuous cargo work and optional deterministic contracts (CG-01–03, FC-01–02).
- DEC-26 (P): fixed marginal prices by family, paid basis and resale cap (PS-01–04); H pacing.
- DEC-27 (P): standby and restricted recovery credit (ER-01–03); D depot, H incentives, E/G offline.
- DEC-28 (O): final cargo and cosmic rates, unlock costs, manufacturing inputs, recovery viability and runtime budgets (D/E/G/H). DEC-09 and DEC-23 refined, not silently superseded.

## v0.0D candidates
- DEC-29 (P): 18 fixed milestones, exact mm and permanent free entitlements; WP-01–04, EC-01–02, CC-01–02. H pacing.
- DEC-30 (P): universal mixed-era fictional adapters and optional infrastructure costs, IF-01–03.
- DEC-31 (P): 24 environments including depot, ENV-01–02; F art.
- DEC-32 (P): ER-02 rescue refinement, finite bound and all-pool restricted reserve, IF-04; G/H validation.
- DEC-33 (O): cosmic cargo extensions, research, balance and visual implementation (E/F/G/H). Preserve DEC-10/23/27 history.

## v0.0E candidates
- DEC-34 (P): base desk, C11, immutable DAG and RP reservations.
- DEC-35 (P): existing upgrade gates and paid kit manufacture.
- DEC-36 (P): six opt-in tiers, bounded scheduler and viable expansion.
- DEC-37 (P): free eight-hour cap, clock high-water and cursor; no perfect local clock trust claim.
- DEC-38 (O): G durability/budgets; H balance, recovery incentives and clock manipulation. Earlier decisions preserved.

## v0.0F candidates
- DEC-39 (P): colorful side-on illustrated sprite direction, 8px/m, owner pixel-art versus illustration choice remains O (VD/VA).
- DEC-40 (P): 24 layered environments and bounded scene budgets (EA).
- DEC-41 (P): train-first responsive shell, exact navigation and command lifecycle (UI/NV).
- DEC-42 (P): 44px targets, 100–200% text, contrast and input matrix, reduced motion (IA/UX).
- DEC-43 (O): G final device budgets, renderer and accessibility capabilities; owner art style and asset licensing before production. Prior decisions preserved.

## v0.0G candidates
- DEC-44 (P): pure GDScript base-10000 exact integers, AVL rope and bounded resource failure.
- DEC-45 (P): single writer, staged tick, command receipts.
- DEC-46 (P): canonical JSON SHA-256, two generations, durable offline cursor.
- DEC-47 (P): Compatibility renderer, platform adapters and provisional budgets.
- DEC-48 (O): engine pin, actual durability, receipt growth, performance and H pacing; earlier decisions preserved.

## v0.0H candidates
- DEC-49 (P): excessive growth in optimistic reinvestment proxy; candidate rate and manufacturing revisions require approval.
- DEC-50 (P): cosmetic-only optional rewards and USD4.99 one-time premium; no gameplay gates.
- DEC-51 (O): channel, audience, consent, price, restoration and legal/platform review before commercial enablement.
- DEC-52 (P): consolidated traceability and decomposed implementation roadmap, runtime gates pending. Preserve earlier decisions.

## H.1 candidates
- DEC-53 (P): smooth global acquisition-weight prefix, explicit version and immutable position counter; mixed quote calibration pending.
- DEC-54 (O): first-purchase exception, recovery-rate correction, actual diverse compositions/automation and owner activation approval.

- DEC-55 (P): replace order-dependent candidate with common additive acquisition surcharge; terrestrial anchor calibration only, full surcharge on manufacture and conversion. Owner approval pending.

## H.1.1 batch 3
- DEC-56 (P): extended common surcharge schedule with positive constant tail; choose near-730-day candidate over lower unconstrained aggregate error. Approval and batch 4 anti-abuse review pending.

## H.1.1 batch 4
- DEC-57 (P): full common surcharge at manufacture settlement, issue-only acquisition counter, conversion priced without increment, completion re-quote. Candidate factory50 and rate/upgrade adjustments.
- DEC-58 (O): ordinary recovery 15min funding reference, severe size-based credit rejected for deliberate-failure incentive; safe practical alternative required.

## H.1.1 batch 4.1
- DEC-59 (P/O): productive depot envelope candidate rejects count-only credit; zero-cargo fallback and custody rule approval unresolved.
- DEC-60 (O): normalized cargo rates tested across seven world-gated profiles; passenger and service pacing require further design and research-gated validation.

## H.1.1 batch 4.2
- DEC-61 (P): lifetime issued millimeter surcharge, interpolation of HC prefix, no sale reset; conversion length accounting pending.
- DEC-62 (O): temporary recovery equipment proves finite reference funding but pathological duration and repeat incentives fail; consider explicit custody/reactivation amendment.

## H.1.1 batch 4.3
- DEC-63 (P): depot custody and progressive reactivation, no free length or ordinary cash.
- DEC-64 (O): viability guard changes manual overload policy; practical full reactivation and repeat loan guarantee unresolved.

## Owner approval — 2026-12-13
- DEC-65 (R, owner approval 2026-12-13): FE-01–04 and HR-01–04 approved as V2 implementation baseline, with mixed strategy variance accepted as design interpretation; all runtime gates retained. Supersedes earlier candidate-only approval status, not historical measurements.


- DEC-66 (P): Godot 4.8-stable standard and matching 4.8.stable templates, Compatibility renderer, local-only Python standard-library harness. Engine published 2026-12-10. No automatic download, paid CI, or deployment. Device/export and runtime verification pending.
