# Locomotives — v0.0B
LOCO-01 (P): catalog v1 candidate. All numbers fictional gameplay proposals, not engineering recommendations. Length includes coupler; mass is tare; traction N, power W, speed mm/s, energy rate EU/s at full output, upkeep cents per hour per unit at full condition independent of fuel. EU is abstract energy unit, not joule. Fuel price and conversion owned by C; track/technology by D/E. No paid unlock.

| ID | Family | Length mm | Mass kg | Traction N | Power W | Speed mm/s | Energy EU/s | Upkeep cents/h | Energy | Prerequisite |
|---|---|---:|---:|---:|---:|---:|---:|---:|---|---|
| L01 | Steam | 20000 | 80000 | 100000 | 500000 | 20000 | 10 | 100 | coal | start |
| L02 | Diesel | 22000 | 100000 | 200000 | 1500000 | 30000 | 16 | 180 | diesel | regional diesel |
| L03 | Electric | 22000 | 90000 | 250000 | 3000000 | 50000 | 20 | 220 | electric | national electrification |
| L04 | Hybrid | 24000 | 110000 | 300000 | 4000000 | 60000 | 24 | 260 | hybrid | continental hybrid |
| L05 | Hydrogen | 24000 | 100000 | 400000 | 6000000 | 80000 | 30 | 320 | hydrogen | global hydrogen |
| L06 | Maglev | 26000 | 90000 | 600000 | 12000000 | 120000 | 45 | 500 | electric | global maglev |
| L07 | Fusion | 30000 | 120000 | 1200000 | 40000000 | 250000 | 80 | 900 | fusion | lunar fusion |
| L08 | Interplanetary | 40000 | 150000 | 3000000 | 200000000 | 1000000 | 150 | 1800 | exotic | planetary propulsion |
| L09 | Interstellar | 50000 | 200000 | 10000000 | 2000000000 | 10000000 | 300 | 4000 | exotic | interstellar propulsion |

LOCO-02 (P): L01–L05 terrestrial-inspired; L06 maglev is stylized existing technology, requiring compatible track; L07–L09 speculative fictional propulsion. Track adapters/transitions must preserve existing train and permit mixed eras, subject to D compatibility rules; no automatic scrapping. For this model hybrid is one abstract fuel pool, not a second independent power source. All locomotives have zero freight capacity. Internal upgrades levels 0–5, require E research per family/level; traction and power multiplied by (100+10*level)/100, floor; length, mass, rated speed unchanged; full-output energy and upkeep multiplied by same factor, ceil. Family replacement is a separately priced atomic conversion retaining serial, only on approved research path L01→L02→L03→L04→L05→L06→L07→L08→L09; no automatic conversions, C/E price/requirements unresolved. Preserve condition; preview length and mass changes. Future balance may amend values via versioned catalog.

LOCO-03 (R/P): distributed engines contribute additively regardless of location, no per-coupler force model. Location affects visual identity and navigation, not traction in B. This intentionally avoids forcing players to micromanage spacing. Infrastructure compatibility and fuel availability constrain output, never remove owned locomotives. Formula in [operating mechanics](OPERATING_MECHANICS.md).
