# v0.0G — Performance budgets
## PB-01 (P) — Targets
Candidate reference profiles: Windows x64 4-core/8GiB integrated GPU 1280x720; Android arm64 4-core midrange/4GiB 720p; Web Chromium/Firefox on Windows profile, WebGL2 single-thread. I pins device/browser versions. Record actual CPU/GPU/RAM/OS/engine/export/thermal conditions.

| Metric | Proposed target |
|---|---|
| Frame p95 | <=16.7ms desktop normal; <=33.3ms mobile/low |
| Tick p95 S<=256 | <=5ms desktop, <=10ms mobile/Web |
| Tick p95 S=10000 | <=100ms desktop, <=200ms mobile/Web |
| Input acknowledgement p95 | <=100ms |
| Exact lookup p95 S<=10000 | <=5ms |
| 100-digit add/multiply/divide p95 | <=1/5/10ms |
| Steady process memory S<=256 | <=256MiB native, <=384MiB Web |
| Save S<=256, receipt fixture <=1000 | <=2MiB |
| Save/load p95 S<=256 | <=250/500ms native, <=1000/1500ms Web |
| 28800 ticks S<=32 | <=30s desktop, <=60s mobile/Web |
| S=100000 fragmentation | safe completion or atomic resource failure, no crash |

Offline target may require proven batching or revision, never skipped semantics. 64MiB decoded save and receipt/limb budgets candidate resource boundaries, not gameplay caps.

## PB-02 (R/P) — Method
Fixtures N=10^6,10^15,10^20 at S=2/32/256, consistent composition proportions where possible; S=10000/100000 distinct legal runs. Purchase/split/merge/move, exact arithmetic, front/mid/rear/distance, mixed tick, research/manufacture, full offline cap/crash, save restore, normal/low rendering. Warm 60 frames/10 ticks, >=1000 steady frames/ticks, >=30 save/load/lookup/arithmetic trials, >=3 offline runs; report p50/p95/max, peak memory, save bytes, limbs, segments, receipts and allocations. Compare fixed-S N scaling, malformed/oversized input and rollback. No measured result claimed in G.
