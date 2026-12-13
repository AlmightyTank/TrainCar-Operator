# v0.0C — Cargo systems
All rates P; typed quantities and mass follow TS-02/RS-01. Normal cargo is a service, not tradable inventory; no buying and reselling the same payload.

## CG-01 (P) — Catalog and loading
Each family has one compatible ordinary cargo class. Rates below are cents per full-capacity equivalent vehicle-second at full operating efficiency; upgraded capacity scales revenue proportionally to base capacity. Cargo market always supplies ordinary cargo on unlocked compatible route, no real-time prices. Load at tick boundary to floor(capacity*utilization/10000), P utilization 10000 default, adjustable to zero; use kg for freight and seats for passengers. Passenger mass 100 kg/seat, clamp occupied seats by floor(payload cap/100). Actual load passed to OM-01 before motion. Contract allocation replaces ordinary cargo in reserved capacity, not in addition. Service cars/engines have zero ordinary revenue.

| Class | Stock | Full rate cents/s | Unit | Availability |
|---|---|---:|---|---|
| General | C01 | 511 | kg | start |
| Minerals | C02 | 700 | kg | local bulk |
| Liquid fuel freight | C03 | 1000 | kg | regional |
| Heavy equipment | C04 | 1400 | kg | regional |
| Containers | C05 | 2200 | kg | national |
| Cold goods | C06 | 3400 | kg | national cold chain |
| Standard passengers | C07 | 1600 | seats | regional |
| Luxury passengers | C08 | 5000 | seats | continental |

Liquid freight is not locomotive fuel; no implicit conversion. Future extraterrestrial classes lunar regolith, vacuum liquids, orbital containers, asteroid ores, exotic matter: reserved concepts only, D/E/H determine catalog, rates and eligibility; no active fabricated stock IDs.

## CG-02 (P) — Throughput and revenue
Per segment and allocation class, B efficiency e=OM-02 basis points; per-car condition c, allocated ordinary units a, base capacity b. Cold e=0 if OM-03 auxiliary fails. If no active traction/power or no movement, e=0. Effective efficiency h=floor(e*c/10000). Work numerator per tick=q*a*h (unit-bp); equivalent delivered units accumulate over denominator 10000. Abstract loading and unloading is continuous service, no terminal waiting; work is capacity-time service, not physical distance or literal shipment volume. Ordinary revenue numerator = q*a*h*rate; denominator b*10000. Sum across runs of same family using family-specific remainder; credit floor((prior remainder+sum)/denominator), retain remainder. No rounding per vehicle or per run. Contract capacity contributes only to contract work, using separate remainder. Clear no remainder on splitting/merging; persist across sale and idle, never transfer between families. Route and infrastructure gate loading; incompatible loaded stock must unload explicitly before sale or route change; normal unloading on command releases service load, not cash. Contract reservations block unloading until released. No mass double counting. UI shows occupied units, actual kg, throughput, gross and net separately.

## CG-03 (R) — Scale
Represent allocations per compatible homogeneous serial range, aggregate quantities and condition; complexity O(S+K) for S segments and K allocation boundaries, not N vehicles. Contract capacity reservation uses serial interval references; split/move preserves allocation. Validate no overlap in reserved capacity slots, no excess payload, no cargo payout on unloaded stock, stopped or recovery service. Ordinary revenue remains available without accepting contracts.
