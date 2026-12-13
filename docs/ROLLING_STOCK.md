# Rolling stock — v0.0B
RS-01 (P): candidate catalog v1. Length mm includes coupler, tare and max payload kg; capacity is separate typed quantity; upkeep cents/hour; speed mm/s. Cargo capacity in kg unless otherwise shown. All values proposed. Cargo loading never exceeds max payload; passenger mass included as actual load supplied by C, not inferred from seat count in B.

| ID | Family | Length mm | Tare kg | Payload kg | Capacity | Speed mm/s | Upkeep | Availability / requirements |
|---|---|---:|---:|---:|---|---:|---:|---|
| C01 | Boxcar | 20000 | 20000 | 40000 | 40000 general kg | 30000 | 20 | start |
| C02 | Hopper | 18000 | 24000 | 60000 | 60000 bulk kg | 30000 | 25 | local bulk loading |
| C03 | Tanker | 20000 | 28000 | 50000 | 50000 liquid kg | 30000 | 30 | regional liquid loading |
| C04 | Flatcar | 22000 | 22000 | 55000 | 55000 heavy kg | 40000 | 25 | regional heavy loading |
| C05 | Container | 24000 | 26000 | 70000 | 70000 container kg | 50000 | 35 | national intermodal |
| C06 | Refrigerated | 22000 | 30000 | 40000 | 40000 cold kg | 50000 | 50 | national cold chain, electric auxiliary |
| C07 | Passenger | 24000 | 35000 | 10000 | 80 seats | 60000 | 45 | regional stations |
| C08 | Luxury passenger | 26000 | 40000 | 6000 | 40 seats | 60000 | 80 | continental premium stations |
| C09 | Maintenance | 20000 | 30000 | 0 | 100 repair units/h | 60000 | 60 | regional workshop |
| C10 | Energy | 22000 | 35000 | 0 | 10000 electric EU | 80000 | 50 | national storage |
| C11 | Research | 24000 | 40000 | 0 | 10 research units/h | 80000 | 90 | continental laboratory |
| C12 | Manufacturing | 30000 | 60000 | 0 | 5 work units/h | 80000 | 150 | global factory |

RS-02 (P): levels 0–5, same family only, requires corresponding E research. Capacity and payload cap increase by floor(base*(100+10*level)/100) for freight, seats and service capacity; zero payload remains zero; length/tare/speed unchanged; upkeep ceil with same factor. Actual load unchanged and never exceeds new cap. Energy storage upgrades require pool capacity update without creating energy. Refrigerated auxiliary demand 2 electric EU/s per car (ceil scaled by level); if unavailable, cold cargo delivery efficiency zero, other vehicles unaffected. Research/manufacturing outputs and maintenance work are capacities, not unconditional payouts; E/C specify input and work settlement. No per-car consumable chores. Maintenance service rate is applied to aggregate vehicle condition by policy in operating mechanics; no automatic money creation. Service and passenger roles remain non-powered. Energy pools have abstract mass already included in tare, no additional fuel mass.

RS-03 (O): future extraterrestrial candidates (not in v1 catalog): lunar regolith hopper, vacuum-rated tanker, orbital container, radiation-shielded habitat, cryogenic cargo, fusion fuel storage, asteroid refinery and interstellar research car. D/E specify prerequisites, prices, compatibility, units and route limits. Terrestrial vehicles remain owned and upgradeable after Earth; D must resolve speed compatibility without forced removal. C defines cargo types, occupancy, load and passenger mass; E defines actual service output. No revenue assumptions here.

See [train state](TRAIN_SIMULATION.md) and [locomotives](LOCOMOTIVES.md).
