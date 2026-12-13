# v0.0F — Environment art
## EA-01 (P) — All ENV-01 profiles
Each row has foreground track/terrain, middle ground, background, palette, ambient cue. No route coefficients changed. Fictional protected infrastructure preserves mixed-era visuals per IF-02.

| ID | Environment | Palette | Foreground | Middle | Background | Ambient |
|---|---|---|---|---|---|---|
| E00 | Recovery depot | Slate/amber | Service track and tools | Workshop sheds | Low hills | Repair lamps |
| E01 | Countryside and farms | Grass/sky | Ballast and fences | Fields and barns | Rolling hills | Clouds |
| E02 | Forest | Pine/moss | Roots and rail | Tree trunks | Forest canopy | Leaves |
| E03 | Agricultural valley | Gold/green | Fields and crossings | Silos and orchards | Valley ridges | Windmill |
| E04 | Industrial zone | Rust/slate | Sidings | Factories and cranes | Industrial skyline | Steam vents |
| E05 | City | Blue/brick | Platforms | Buildings and bridges | Skyline | Window lights |
| E06 | Mountains and tunnels | Stone/blue | Tunnel portals | Cliffs | Peaks | Waterfall |
| E07 | Desert | Sand/ochre | Dry ballast | Dunes and rocks | Mesas | Dust |
| E08 | Snowfield | Ice/blue | Snow banks | Pines and shelters | Snow peaks | Snowflakes |
| E09 | Coastline | Teal/sand | Coastal track | Cliffs and docks | Sea horizon | Waves |
| E10 | Ocean crossing | Navy/cyan | Bridge deck | Pylons and ships | Open sea | Waves |
| E11 | Orbital gateway | Indigo/steel | Sealed guideway | Gateway trusses | Earth backdrop | Beacon |
| E12 | Lunar terrain | Gray/violet | Protected track | Craters and stations | Earthlit horizon | Dust motes |
| E13 | Solar observation corridor | Gold/indigo | Shielded track | Observation panels | Stylized solar disc | Panel lights |
| E14 | Mars surface | Red/umber | Sealed rails | Rovers and domes | Ridges | Dust |
| E15 | Asteroid field | Charcoal/cyan | Habitat guideway | Mining platforms | Distant rocks | Beacons |
| E16 | Jupiter orbital | Ochre/cream | Orbital track | Stations | Banded planet | Station lights |
| E17 | Saturn rings | Gold/gray | Protected spans | Ring fragments | Ringed planet | Light glints |
| E18 | Uranus orbital | Pale cyan | Orbital guideway | Research stations | Ice giant | Beacon |
| E19 | Neptune orbital | Deep blue | Sealed guideway | Remote stations | Blue planet | Beacon |
| E20 | Kuiper Belt | Blue/charcoal | Frontier track | Ice bodies | Distant stars | Sparse beacons |
| E21 | Interstellar space | Indigo/black | Field corridor | Relay stations | Star field | Slow glints |
| E22 | Alpha Centauri | Violet/gold | Arrival track | Habitat stations | Multiple star discs | Station lights |
| E23 | Galactic frontier | Purple/teal | Modular corridor | Procedural relay motifs | Nebula palette | Sparse glints |

## EA-02 (R/P) — Bounded scenery
Four layers: sky factor 0, background .15, middle .45, track/foreground 1 relative to local camera. Reusable 512px chunks, at most 12 active chunks total including overscan and transition; pool by layer/texture, never instantiate entire planet. If viewport needs more, tile one bounded background surface or lower detail, not exceed pool. Exact chunk index derived from save/world/environment seed and camera-relative offset; visual randomness never changes economics. 0.5s route crossfade per ENV-02, share budget between outgoing/incoming, fallback instant if over cap; reduced motion instant, ambient off. E00 depot distinct warning banner, no misleading progress. E23 variation uses frontier high-water/visual seed, no new gameplay ID. F sets direction only; G validates device rendering.
