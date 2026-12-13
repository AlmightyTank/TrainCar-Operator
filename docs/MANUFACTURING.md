# v0.0E — Manufacturing
## MF-01 (P) — Recipes
C12 level zero 5 work units/hour, RS-02 upgrade and condition apply. Version 1 recipe for each existing family: one abstract nontradeable material kit per vehicle at ceil(3*B/5) cents; max(1,ceil(B/25000)) work units. Represents all paid inputs, no free material source, cargo mass or kit resale. T-MFG and target family eligibility, including C12 itself; requires owned capacity. No speculative stock.

| Family | Kit cents | Work units/vehicle |
|---|---:|---:|
| L01 | 300000 | 20 |
| L02 | 1500000 | 100 |
| L03 | 6000000 | 400 |
| L04 | 30000000 | 2000 |
| L05 | 150000000 | 10000 |
| L06 | 600000000 | 40000 |
| L07 | 6000000000 | 400000 |
| L08 | 60000000000 | 4000000 |
| L09 | 600000000000 | 40000000 |
| C01 | 15000 | 1 |
| C02 | 27000 | 2 |
| C03 | 48000 | 4 |
| C04 | 60000 | 4 |
| C05 | 108000 | 8 |
| C06 | 180000 | 12 |
| C07 | 90000 | 6 |
| C08 | 300000 | 20 |
| C09 | 150000 | 10 |
| C10 | 360000 | 24 |
| C11 | 900000 | 60 |
| C12 | 3000000 | 200 |

## MF-02 (R/P) — Queue
Up to 8 FIFO jobs, one head, immutable job ID, recipe version, exact q, reserved cents=q*kitPrice, progress numerator, insertion rule rear default. ECO-02 reserve all cost at enqueue, expense on completion only. Running tick adds sum(qC12*upgradedCapacity*conditionBP), denominator 36000000; cap at q*work*denominator, excess expires. No work bank or standby work. At completion validate current eligibility, insertion/resource budget and reservation; consume cash and atomically append q full-condition level-zero vehicles via TS-04 ManufactureReceipt, fresh contiguous serials, basis kit price, no fuel fill, WP-02 evaluation. Blocked job remains ready; retry relevant change/manual request only. Cancel incomplete/blocked releases reserve, loses work; kits not consumed. Completed receipt (saveId,jobId) immutable, no duplicate output. Preserve queue through world changes/offline.

## MF-03 (R) — Conservation
Cost >=60% base, resale <=50% PS-03; manufacture/sell strictly loses money for each positive base. No restricted recovery funding. Reserved cash unavailable elsewhere; original recipe snapshot persists. Exact aggregate work and output, no per-car loop. G durability, H throughput.
