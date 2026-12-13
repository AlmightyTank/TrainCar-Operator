# H.1 — Progression pacing
## PP-01 — Target clock
Cumulative normal operating logical seconds, including authorized offline operation; active interaction and calendar elapsed are separate. Eight-hour free offline cap unchanged. 730d galactic target provisional, endless frontier unlimited. No forced reset or payment. Actual first purchase must be immediately affordable; model fails this requirement (see BR-01).
## PP-02 — Calibration evidence
First B-style smooth seed and two refinements plus 27 further trials (including re-evaluated seed); all exact cash ledgers conserved. Selected minimum relative absolute timing error among second-pass candidates, not global optimum. [Reference code](acceptance/fixtures/h1_reference.mjs), [initial results](acceptance/fixtures/h1_results.json), [calibration code](acceptance/fixtures/h1_calibration.mjs), [second-pass results](acceptance/fixtures/h1_calibration.json). Run with Node.js locally, no dependencies. Seconds below; null means not reached. Original is constant-price genesis proxy, bounded 30d; H's separate endowed hourly model reached Earth in 4h. Final proxy uses smoothed weight, hourly late cadence.
| Target | Goal s | Original s | Selected s | Window |
|---|---:|---:|---:|---|
| 10 vehicles | 450 | 61 | 501 | PASS |
| 100 vehicles | 2700 | 491 | 2691 | PASS |
| 1,000 | 16200 | 831 | 14400 | PASS |
| 10,000 | 64800 | 1181 | 61200 | PASS |
| 100,000 | 432000 | 1531 | 367200 | PASS |
| Earth | 1814400 | 1991 | 1843200 | PASS |
| Moon | 3888000 | 2331 | 3956400 | PASS |
| Solar | 6480000 | 2701 | 6555600 | PASS |
| Mars | 9072000 | 3091 | 10159200 | PASS |
| Kuiper | 15552000 | 10800 | 17107200 | PASS |
| Light year | 27216000 | 18000 | 30600000 | PASS |
| Alpha | 38880000 | 21600 | 35910000 | PASS |
| Galactic | 63072000 | 25200 | 63169200 | Provisional |
12/12 specified timing windows met in selected proxy. All 18 physical thresholds evaluated, crossing seconds:
| Milestone | Seconds |
|---|---:|
| M01 | 2691 |
| M02 | 14400 |
| M03 | 61200 |
| M04 | 367200 |
| M05 | 1310400 |
| M06 | 1843200 |
| M07 | 3956400 |
| M08 | 6555600 |
| M09 | 10159200 |
| M10 | 12427200 |
| M11 | 13334400 |
| M12 | 14313600 |
| M13 | 15418800 |
| M14 | 16182000 |
| M15 | 17107200 |
| M16 | 30600000 |
| M17 | 35910000 |
| M18 | 63169200 |
## PP-03 — Sensitivity and limitations
| Strategy | Earth s | Moon s | Light year s | Galactic s |
|---|---:|---:|---:|---:|
| active | 1843200 | 3956400 | 30600000 | 63169200 |
| casual | 1962000 | 4122000 | 30963600 | 63622800 |
| passive | — | — | — | — |
| bounded automation proxy | 1843200 | 7538400 | — | — |
| 75% utilization | 2455200 | 5270400 | 40809600 | 84258000 |
| worst resistance | 1843200 | 3956400 | 30600000 | 63169200 |
| 30 minute late cadence | 1834200 | 3943800 | 30571200 | 63133200 |
Actual genesis cash/stock/coal, one-second acceleration first hour, traction and mass, utilization, continuous fuel acquisition proxy, upkeep remainder, hourly paid restoration, desk RP accrual. Later intervals use final speed for entire interval, assume immediate full-condition restoration, net continuous affordability rather than actual ECO-03 preflight. No actual research/contract/manufacturing settlement, no world gating or AU permissions/epoch budgets; bounded expansion is NOT actual automation. Mixed block quote is averaged, not canonical per-family pricing. No actual production output; service strategies only H analytic/reference coverage. Passive zero purchases never reaches milestones; casual and low utilization miss windows, limited quantity stalls cosmic. Exact full-state validation and canonical mixed quotes required before approval. First-purchase correction and recovery-rate design unresolved. Do not interpret reference pass as runtime pacing validation. No claim that all vehicles have meaningful ROI.

## H.1.1 terrestrial follow-up
[HT-03](TERRESTRIAL_CALIBRATION.md): 6/6 active terrestrial windows, failed casual early cases retained. Prior cosmic weighted-model results not transferable to additive pricing; recalibrate next.

## H.1.1 batch 3
[Cosmic results](COSMIC_CALIBRATION.md): six cosmic windows met, Galactic 731.96d, frontier 10 reached, frontier 100 not reached in bounded model. Sensitivity failures retained.
