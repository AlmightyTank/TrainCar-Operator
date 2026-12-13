# v0.0E — Research system
R = inherited/requested constraint; P = proposed rule or balance value; O = unresolved. All E numbers P. Preserve A–D identifiers, catalogs and formulas.

## RE-01 (R/P) — Generation
Exact nonnegative integer RP, separate from cash, genesis zero. Base desk available without research or C11. Each normal running tick as OM-04 adds 60*10000 + sum(q*upgraded C11 capacity*c) to numerator; capacity RP/hour per RS-02, condition c in bp. Credit floor(accumulated/36000000), retain remainder. Base 1 RP/60 running seconds, full-condition level-zero C11 adds 10 RP/hour. No standby work, per-car loop, extra fuel or cargo payout. Existing upkeep applies. RP cannot become cash.

## RE-02 (R/P) — Queue
Available+reserved+spent=generated RP. State includes completed IDs, FIFO up to 8 jobs, monotonic job ID, remainder. Enqueue reserves full catalog cost; require achieved world, completed parents, unique incomplete tech, current revision and affordability. One active head; duration=cost RP in running seconds; advance after normal motion. Completion consumes reservation and issues unique (saveId,techId) permanent receipt; no excess work transfer. Cancel incomplete job releases full RP, loses progress; completed immutable. Waiting jobs reorderable. Stale/replay semantics TS-04/ECO-02. No cash or premium gate.

## RE-03 (R) — Reachability
Validate unique IDs, positive costs, existing parents, DAG and parent world <= child world. Starter L01/C01, base desk, manual operations, existing ECO-03 refuel, milestones, free infrastructure and ER/IF recovery never gated. Permanent research survives world transitions and stock reduction. G owns durable receipts and save state.
See [tree](TECHNOLOGY_TREE.md).
