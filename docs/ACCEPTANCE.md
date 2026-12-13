# Acceptance and traceability

## v0.0A documentation gate
The gate is separate from future gameplay tests. Candidate review requires all five files, all nine roadmap entries in order, unique TCO-01 through TCO-15 requirement definitions and one mapped acceptance row per requirement; all internal Markdown links resolve. Every provisional numeric value is clearly marked, every unresolved decision has a later owner slice, and the change contains only the five requested Markdown paths. Verify no workflow files, SDKs, runtime code or paid operations are added. Review baseline and branch/PR uniqueness before writing; record commit and PR after creation. Owner merge is not asserted by this document.

## Future acceptance matrix
All runtime criteria below are planned and unexecuted. P performance and balance targets require later approval. Each test must record engine/build, fixture, expected/actual result, and failure diagnostics.

| Test | Requirement | Measurable pass criterion | Owner |
|---|---|---|---|
| AC-01 | TCO-01 | Each target build starts one local single-player session and shows side-on train with no server dependency. | I/0.4 |
| AC-02 | TCO-02 | Add, insert, reorder and upgrade stock in fixtures; one consist remains, counts and configured coupled length reconcile exactly after each command. | B/0.2 |
| AC-03 | TCO-03 | Complete three successive purchase/earn cycles; no forced reset; recover from an operating deficit without wiping assets. | C/0.3 |
| AC-04 | TCO-04 | New save has one engine and one freight car; first expansion achievable; complete, skip and revisit tutorial; no exclusive reward. | F/0.4 |
| AC-05 | TCO-05 | Idle and active fixtures reconcile gross, costs and net; active contract is optional; idle earns without clicks. | C/0.3 |
| AC-06 | TCO-06 | One positive and one rejected fixture per ten system interfaces; failed transactions leave balances and stock unchanged; successful settlement occurs once. | B–E/0.6 |
| AC-07 | TCO-07 | Test threshold minus one length unit, exact threshold and threshold plus one; only latter two unlock Earth; distance traveled alone never unlocks it. | D/0.7 |
| AC-08 | TCO-08 | Progress Earth to lunar and later milestone fixtures; preserve stock, cash, research and achievements; no payment or reset required. | D/0.8 |
| AC-09 | TCO-09 | Append stock, verify visible change; jump to first/middle/last/index at 10^6 logical vehicles; bulk order equals declared pricing policy. | F/G/0.4 |
| AC-10 | TCO-10 | Complete core flow with keyboard/mouse and touch; verify text scaling, non-color cues, focus, reduced motion and audio; proposed contrast/touch thresholds measured after F approval. | F/0.9 |
| AC-11 | TCO-11 | Fixed-segment fixtures at 10^6 and 10^15 vehicles plus values beyond signed 64-bit; exact totals and split/merge conservation; no count-proportional node allocation; safe numeric failure rather than wrap. | G/0.9 |
| AC-12 | TCO-12 | With network disabled save/restart/restore; corrupt primary recovers checkpoint; negative elapsed yields zero reward, repeated catch-up cannot double-credit, capped long elapsed bounded; browser backup round-trip. | E/G/0.6 |
| AC-13 | TCO-13 | Local Windows/Android/Web build and smoke evidence; benchmark declared devices using fixed workload; proposed p95 <=16.7 ms and bounded renderer tested after budget approval. | G/I/0.9 |
| AC-14 | TCO-14 | Decline all monetization and reach each world through fixture progression; ad unavailable/offline never blocks play; audit no mandatory ad, account or energy gating. | H/0.9 |
| AC-15 | TCO-15 | A diff restricted to five Markdown files; later release scope audit finds no multiplayer/fleet/server requirement or unauthorized commercial integration. | A/H |

## Failure and release policy
Fail closed on invalid commands or corrupt saves; record defects and reproduce locally. Do not treat design review, synthetic tests or an open PR as runtime acceptance. Final release requires approved numerical rules, all applicable runtime tests, platform export verification, accessibility review and documented licensing/privacy decisions.

## v0.0B gate
[Detailed B acceptance](acceptance/V0.0B_ACCEPTANCE.md) maps TS, LOCO, RS and OM requirements to 16 future runtime scenarios and 14 golden fixtures. Documentation arithmetic checks are not gameplay test results. Preserve AC-01–15.

## v0.0C gate
[Detailed C acceptance](acceptance/V0.0C_ACCEPTANCE.md): 16 requirements mapped to 16 planned runtime tests and 21 executed arithmetic checks. Preserve AC-01–15 and B-AC01–16; runtime evidence remains pending.

## v0.0D gate
[Detailed D acceptance](acceptance/V0.0D_ACCEPTANCE.md): 15 requirements, 15 future runtime tests, 18 executed reference checks. Preserve earlier IDs; runtime validation pending.

## v0.0E gate
[Detailed E acceptance](acceptance/V0.0E_ACCEPTANCE.md): 18 requirements and mapped future runtime tests, 22 executed reference checks. Earlier IDs preserved. Runtime pending.

## v0.0F gate
[Detailed F acceptance](acceptance/V0.0F_ACCEPTANCE.md): 19 requirement IDs and planned tests, 21 executed design checks. Runtime evidence pending; prior IDs preserved.

## v0.0G gate
[Detailed G acceptance](acceptance/V0.0G_ACCEPTANCE.md): 24 requirements, 21 reference checks; full runtime evidence pending. Prior IDs preserved.

## v0.0H gate
[Detailed H acceptance](acceptance/V0.0H_ACCEPTANCE.md), [balance references](acceptance/V0.0H_BALANCE_REFERENCE.md) and [consolidated matrix](RELEASE_ACCEPTANCE.md): 123 inherited acceptance rows, 21 new requirements, 24 passing reference checks. Pacing proxy fails target; runtime and commercial validation pending. No inherited formula changes.

## H.1 gate
[H.1 acceptance](acceptance/V0.0H1_ACCEPTANCE.md): nine new criteria, 252 catalog checks; reference timing and remaining blockers recorded. No approval of V2.

## H.1.1 batch 2 reference gate
[HT-01–04](TERRESTRIAL_CALIBRATION.md): 1842 passing integrity assertions, 15 calibration trials and six active terrestrial windows. No runtime acceptance; cosmic and recovery pending.

## H.1.1 batch 3
[HC-01–04 cosmic reference gate](COSMIC_CALIBRATION.md): 44/44 reference assertions, six cosmic windows met, actual runtime and F:100 crossing pending.

## H.1.1 batch 4
[HS-01–06](SERVICE_AND_RECOVERY_CALIBRATION.md): 260 reference assertions passed including expected severe-recovery defect detection; no runtime acceptance. Balance activation blocked by HS-05 and mixed-fleet/service calibration.

## H.1.1 batch 4.1
[HSR-01–03](MIXED_FLEET_AND_RECOVERY_REFINEMENT.md): 41/41 recovery reference assertions, seven conserving mixed-fleet trajectories; expected design failures retained. No runtime acceptance or activation.

## H.1.1 batch 4.2
[HL-01–04](LENGTH_PRICING_AND_RECOVERY.md): 47/47 length assertions, 40/40 recovery assertions including detected residual defect, seven conserving profiles. Practical severe recovery gate FAIL.

## H.1.1 batch 4.3
[HD-01–05](RECOVERY_DEPOT_AND_REACTIVATION.md): 63 reference assertions; minimum productive service passes, full guarantee and anti-repeat remain blocked.

## Owner approval — 2026-12-13
Owner approved H.1.1 design baseline; see [final calibration](FINAL_ECONOMIC_CALIBRATION.md) and [H11 gates](acceptance/V0.0H11_ACCEPTANCE.md). Integrated/runtime tests remain pending.


## v0.0I supplement
[I-AC01–08](acceptance/V0.0I_ACCEPTANCE.md) distinguish static checks from actual engine/platform smoke; inherited runtime gates preserved.
