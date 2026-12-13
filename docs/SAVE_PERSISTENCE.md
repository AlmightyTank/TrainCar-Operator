# v0.0G — Save persistence
## SP-01 (P) — Canonical envelope
UTF-8 canonical JSON, exact integers as decimal strings except bounded schema version, native booleans, ordered arrays, ASCII lexicographic object keys, no whitespace/BOM, fixed JSON escapes for quote/backslash/control chars (lowercase hex for remaining control chars), non-ASCII UTF-8, reject duplicate keys, floats and unknown fields. SHA-256 lowercase hex of canonical payload bytes. Envelope {magic:"TCO-SAVE",schema:1,generation:"...",payloadLength:"...",payloadHash:"...",payload:{...}}. Validate input size before parse, hash and byte length, reject noncanonical encoding. Hash is corruption detection not authenticity. Gameplay projection hash separate SI-02. No compression initially or executable object decoding.

## SP-02 (R/P) — Schema v1
Exact counters strings, catalog IDs/version references, arrays canonical order unless semantic.
| Section | Required records |
|---|---|
| identity | saveId, ruleset/catalog versions and manifest digest, revision, tick, nextSerial, nextTransaction, stream sequences |
| train | ordered AG-01 runs, condition/load/upgrade/basis, typed allocations, retired serial high-water |
| economy | available/reserved, commitments, genesis, lifetime category totals, upkeep numerator, pools/capacity, acquisition/consumption receipts |
| operation | speed/distance, running wear remainder, maintenance remainder, mode, route inputs/version |
| cargoContracts | utilization, ordinary/work remainders, offers/epochs, active/terminal contracts, serial reservations, progress/deadline/reward snapshots |
| world | current world/environment, baseline/improvements, achieved IDs, receipt keys, frontier high-water, original depot route |
| research | available/reserved/spent/generated RP, remainder, completed IDs, ordered jobs/progress/next job |
| manufacture | ordered jobs, recipe snapshot, q, reserved cost, numerator, insertion policy, next job, completion keys |
| automation | consent, allowlists, caps/reserve/max, priorities, epoch usage, cooldowns, overrides, offline flags |
| recovery | restricted credits/reserve, work cursor, authorized package/scope, assistance totals/receipts |
| receipts | command digest/result index, stream high-water, transaction totals/hash chain, achievement/job/contract terminal keys |
| time | checkpoint ID, UTC high-water, pending interval ID/start/end/committed cursor, elapsed/discarded summary, offline enabled |
| ux | settings, tutorial step/skipped/completed, notification IDs, optional camera anchor |

Detached decode, validate cross references, recompute totals, ledger/RP conservation, pool caps, serial disjointness, prerequisites, queue reservations, terminal receipts, cursor bounds and unique IDs before publish. No cached aggregate trust. Unknown newer schema/catalog reject with export/no overwrite. Retain historical catalog versions, no migration changes earned thresholds or financial history.

## SP-03 (R/P) — Migration and storage
Schema 1 initial. Pure sequential migration registry old→next, validate source, copy/transform, validate target and invariants, write new generation only. Hypothetical reference v1→v2 adds UX default false; not active v2. Slots A/B with generation/hash; choose highest fully validated, deterministic slot tie diagnostic. Write inactive temp, flush/close, read back validate, atomic replace/transaction where supported; keep previous valid slot. Torn write recovers highest valid candidate. Never replace sole valid slot until new generation durable. First save one slot then second next checkpoint. I tests actual filesystem/browser guarantees, no unverified fsync claim. Both corrupt: raw backup export or explicit import, never silent genesis. Single writer lease, concurrent tab read-only/reject. Import detached validation and explicit confirmation, new local lineage/slot with save ID and replay history preserved; warn old backup may roll progress back. Self-contained export, no cloud dependency.
