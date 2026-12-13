# Balance V2 — Approval package
Date 2026-12-13. Owner approved the consolidated implementation design on 2026-12-13 and authorized follow-up PR submission. Runtime and commercial release are not approved. 
| Decision | Status |
|---|---|
| Minimum productive recovery, custody exception, optional paced reactivation | Owner-approved direction (HR-01) |
| Viability guard for manual/automatic voluntary mutations | Owner-approved direction (HR-02) |
| Anti-repeat restricted episode/loan/cap/recapture | Approved design, 29/29 bounded assertions; runtime pending |
| Length-based surcharge and $250 intro | Approved design; runtime implementation pending |
| Cargo rates, C11/C12 and recipe work, upgrade charge | Approved design; integrated balance pending |
| Conversion positive length accounting and service charge | Approved design; integrity tests pending |
| Strategy timing interpretation (steam control vs diverse play) | Approved design interpretation |
| Runtime and commercial release | Not approved |
| v0.0I | Pending approved specification merge |

## Affected contracts and migration
TCO-02/03/04/05/06/07/08/11/12/14; TS-01–05, LOCO-01/02, RS-01/02, OM-01–05; ECO-01–04, CG-01–03, FC-01/02, PS-01–04, ER-01–03; WP-01–04, EC-01/02, CC-01–03, IF-01–04; RE-01–03, TT-01/02, UP-01–03, MF-01–03, AU-01–04, OP-01–03; SP/CP and G exact storage/receipt contracts. Preserve immutable prior ruleset/catalog versions and actual paid basis. No retroactive price or physical milestone changes. Persist intro eligibility, issued physical length, conversion increments, quote versions/revisions, restricted assistance/recapture, episode/cursor, custody ranges/original order, loan identity and nonownership. Migration pre-V2 requires validated acquisition and conversion history including sold stock; fail closed and preserve save if unknown, no invented history or reset. No released save currently assumed; foundation must support versioned migrations and fixture tests. 
## Approval instruction
Review [final parameters](FINAL_ECONOMIC_CALIBRATION.md) and [acceptance](acceptance/V0.0H11_ACCEPTANCE.md). Owner approval and follow-up submission authorization recorded. Review and merge the follow-up PR on the existing branch; PR #8 is historical and merged. Runtime acceptance does not occur by approving this document. No merge or activation performed.

## Owner approval — 2026-12-13
Owner explicitly approved consolidated Balance V2 on 2026-12-13. Design baseline approved; no gameplay code or commercial release authorized. Runtime gates H11-AC01–13 remain as applicable, particularly integrated economic integrity. No claim of runtime passage. Follow-up submission explicitly authorized in subsequent owner instruction; no duplicate branch.
