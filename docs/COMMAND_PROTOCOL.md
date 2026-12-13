# v0.0G — Command protocol
## CP-01 (R/P) — Envelope v1
{version:1,saveId,streamId,sequence,commandId,expectedRevision,kind,args,actor}. Exact sequence/revision strings; ID derived from saveId+streamId+sequence (canonical tuple, not ambiguous concatenation). Actor local player, enabled policy or internal simulation; authorization from trusted ingress, never caller text. Internal receipt IDs (save,tick,phase,ordinal) distinct namespace. Allowlisted fields, quantities, units, prerequisites, scope and revision. Result {id,status,reason,revisionBefore,revisionAfter,transactionIds,summary,requestDigest}. Quote read-only revision-bound, confirmation sends one envelope. Reject unknown kinds/fields and unauthorized internal commands.

## CP-02 (R) — Registry
| Commands | Contracts |
|---|---|
| Purchase, PurchaseBatch, Sell, Move, Upgrade, Convert, Repair, Refuel, DiscardFuel | TS-03/04, PS-02/03, UP-01/02, ECO-03; explicit destructive confirmation |
| SetUtilization, Unload, AcceptContract, CancelContract | CG-01/03, FC-01/02 reservation safety |
| EnqueueResearch, CancelResearch, ReorderResearch | RE-02, TT-02 |
| EnqueueManufacture, CancelManufacture, RetryManufacture | MF-01/02 |
| SetPolicy, StopAutomation, SetOfflinePermission, SetBudget | AU-01/04, OP-01/02 consent |
| ImproveInfrastructure, EnterWorld | IF-01, WP-03 |
| EnterStandby, DepotOverride, RecoveryWork, AuthorizeRescue, ApplyRescue, Resume | ER-01/03, IF-04, AU-04 restricted scope |
| TickWork, ManufactureReceipt, ResearchComplete, ContractComplete, MilestoneGrant | Internal only |
| ExportSave, ImportSave, NewSave, Settings, Tutorial | Separate platform/UX port, validated staging and explicit destructive confirmation |

## CP-03 (R/P) — Atomicity and receipts
Stage deltas, validate ledger/stock/energy/RP/reservation invariants and capacity, commit once with exact monotonic revision/transaction sequence. Rejection leaves gameplay unchanged, metadata may persist separately. Existing ID+same request digest returns original result even if revision stale; conflicting digest rejects. Per-stream contiguous sequence high-water and durable digest/result index; reject sequence gaps, closed stream new IDs. Compact detailed ledger history into canonical category totals and hash chain, retain minimal ID/digest/result records for original replay. Candidate 100000 receipt index resource budget; archive only with durable searchable result index, otherwise fail safely rather than forget IDs. H/I refine growth/retention. Cash A+R=genesis+inflows-outflows, RP A+R+spent=generated, assistance separate; reserve completion not charged twice. Successful command and tick increment revision, failed command does not. Internal phases same gateway transaction/invariant port, not public capability.
