# v0.0F — Rolling stock art
## VA-01 (P) — Catalog silhouettes
All 21 existing families; widths are configured B length at 8px/m, not new stats. Coupled pitch includes gap. Body canvas height 64 logical px; axle and coupler alignment VD-02. Each silhouette must remain identifiable in grayscale at zoom 1; name and catalog ID always available.

| ID | Family | Length m | Pitch px | Shape | State effect |
|---|---|---:|---:|---|---|
| L01 | Steam | 20 | 160 | Round boiler, tall stack, cab and driving rods | Coal/steam puffs |
| L02 | Diesel | 22 | 176 | Long hood, angular cab, radiator grille | Exhaust and fan |
| L03 | Electric | 22 | 176 | Box body, twin roof pantographs | Contact glow |
| L04 | Hybrid | 24 | 192 | Split hood, battery bay and roof vents | Power-mode indicator |
| L05 | Hydrogen | 24 | 192 | Rounded tanks, central cab | Vapor plume |
| L06 | Maglev | 26 | 208 | Tapered nose, continuous skirt | Guideway glow; no wheel animation |
| L07 | Fusion | 30 | 240 | Shielded reactor ring, broad cab | Contained reactor glow |
| L08 | Interplanetary | 40 | 320 | Armored long hull, twin propulsion pods | Directional propulsion glow |
| L09 | Interstellar | 50 | 400 | Long streamlined hull, luminous segmented spine | Contained field effect |
| C01 | Boxcar | 20 | 160 | Rectangular body, sliding door | Door/cargo manifest |
| C02 | Hopper | 18 | 144 | Sloping open bins | Visible fill profile |
| C03 | Tanker | 20 | 160 | Cylinder and ladder | Tank gauge |
| C04 | Flatcar | 22 | 176 | Low open deck and tie-downs | Visible equipment |
| C05 | Container | 24 | 192 | Ribbed stacked container silhouette | Container count/fill |
| C06 | Refrigerated | 22 | 176 | Insulated body and cooling fan | Cold-chain icon |
| C07 | Passenger | 24 | 192 | Even window row and vestibules | Occupied windows |
| C08 | Luxury passenger | 26 | 208 | Panoramic windows and observation end | Occupied windows |
| C09 | Maintenance | 20 | 160 | Workshop cabin and tool crane | Repair wrench indicator |
| C10 | Energy | 22 | 176 | Battery racks and guarded terminals | Pool fill gauge |
| C11 | Research | 24 | 192 | Laboratory windows and dish | Research progress icon |
| C12 | Manufacturing | 30 | 240 | Factory enclosure and gantry | Production activity icon |

## VA-02 (R/P) — State overlays
Level 0 plain; levels 1–5 numbered plate plus one to five visible chevrons, no silhouette replacement or length change except actual conversion. Loaded freight shows fill/manifest, unloaded empty profile; sealed freight uses gauge rather than transparent cargo. Passenger windows reflect occupied seat proportion with exact count in inspector, not individual passenger objects. Condition uses text percentage and wrench icon; candidate bands 100%, 75–99%, 25–74%, 0–24% for display only. C09 wrench pulse only when maintenance work receipt active; C11 RP and C12 job status from authoritative work; C10 typed electric pool fill from actual capacity; fuel shortage icon plus text on affected engines, no fictional energy creation. Cold aux failure snowflake crossed and text. Powered motion, stopped, coasting and standby visibly distinct. Effects never award income or imply unowned stock. At overview zoom aggregate counts/icons, not fake individual cars.
