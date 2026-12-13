# H.1 — Economic scaling
## ES2-01 — Smooth candidate
Global n counts permanently issued acquisition positions, including genesis, manufacture reservations and conversions; never decremented by sale/cancel. Positive marginal weight in hundredths, linearly interpolated between anchors below. Let segment a..b, w=b-a, k=clamp(n-a,0,w), m0,m1 endpoint weights. Integer prefix S(n)=sum(m0*k+floor((m1-m0)*k*(k-1)/(2*w))), final tail constant mLast. Signed mathematical floor required. Quote homogeneous family B at n,q = floor(B*S(n+q)/100)-floor(B*S(n)/100). Exact telescoping for contiguous same-family purchases. Mixed family order canonical by catalog ID; each consumes contiguous positions; quote all atomically, no reorder after confirmation. No exponential tail or quantity cap. Candidate uses vehicle count, not nominal length, for acquisition position; mixed lengths change timing. Adjacent anchor slopes meet in real interpolation; integer rounding may cause one-unit stair steps, not abrupt band jump. Positive multipliers even when late anchors decline. Decline is intentional to accelerate cosmic stages, not a sale reset. Sample anchor values:
| n | Weight hundredths |
|---:|---:|
| 0 | 500 |
| 10 | 500 |
| 100 | 550 |
| 1000 | 3000 |
| 10000 | 32000 |
| 100000 | 210000 |
| 2003750 | 650000 |
| 19220000 | 600000 |
| 218500000 | 1000000 |
| 2730000000 | 900000 |
| 375000000000 | 1200000 |
| 473036523629040 | 1800000 |
| 2067169608258905 | 3500000 |
| 473036523629040000 | 3000000 |
## ES2-02 — Alternatives and discrepancy
Constant fixed marginal, linear and quadratic marginal, revenue /10, and research-only one-hour gate were evaluated in [first reference results](acceptance/fixtures/h1_results.json). Constant and revenue-only still rapid late growth; linear/quadratic fail to reach Earth in 30d bounded test; research gate delays only early growth. Smooth pricing selected for further testing, not activation. Hybrid revenue/price candidate not independently calibrated in final pass. Earlier B step schedule was seed direction, not identical smooth anchors. Reference blocks quote average base 750000/11 times weight sum, not canonical mixed family ordering; actual production quote above differs and requires new calibration. This discrepancy prevents approval. Manufacturing quote prefix ceil(3*B*S/500) delta, per-position check against half unscaled base; reserve before job and burn on cancel. All current base prices divisible by 100, but use prefix difference regardless. Buy max via bounded binary search monotonic total cost; no per-vehicle loop. No negative settlement. See [revision](BALANCE_REVISION_V2.md).

## H.1.1 terrestrial candidate
[HT-01–04](TERRESTRIAL_CALIBRATION.md) proposes common additive surcharge instead of per-family weighted prefix. Old candidate retained as historical rejected trial. Cosmic anchors pending.

## H.1.1 batch 3
[Cosmic calibration](COSMIC_CALIBRATION.md) extends additive candidate with constant positive tail; old weighted candidate remains historical.

## H.1.1 batch 4
[HS-03](SERVICE_AND_RECOVERY_CALIBRATION.md) proposes issue-only counter, completion re-quote and no increment on conversion; supersedes previous burn-on-cancel candidate only. No activation.

## H.1.1 batch 4.2
[HL-01](LENGTH_PRICING_AND_RECOVERY.md) candidate supersedes count surcharge only if approved; exact 20m prefix compatibility and millimeter telescoping tested.
