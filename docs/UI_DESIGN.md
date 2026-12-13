# v0.0F — User interface
## UI-01 (R/P) — Train-first shell
Persistent HUD: available/reserved cash, gross/expense/net rates (actual recent receipts, time window labelled), N/E counts, exact length, actual/target speed and traction status, energy pool indicators, condition summary, world, next unearned threshold and current progress. Earth progress remains visible after completion as earned achievement plus actual length; cosmic next milestone separate. Warnings text+icon, no color-only. Projected/potential values explicitly labelled, never added to actual balances. Rates unavailable before samples show dash with explanation. Net uses ECO-01 accounting, distinguish cash fuel acquisition vs consumption. Primary scene remains visible in default shell. Header wraps or collapses secondary data into labelled details, never removes access.

## UI-02 (P) — Responsive layout and text wireframes
Logical usable W,H after safe areas and browser chrome. Desktop W>=1100 and H>=600: margins 16, header 96, footer 56, gap 12 between scene and 320 management panel; main content width W-32, scene W-32-320-12; main height H-32-96-56-24. Default panel may close to expand train. Tablet/landscape compact W>=720 and H>=420: margins 12, header 88, footer 56, gaps 8, full-width scene; management drawer overlays at most 360px width or full screen if content cannot fit. Phone/short viewport: margins 8, header 96, footer 56, gaps 8, full-width scene, management full-screen sheet; body scrolls, persistent back and confirm actions. For very short height use scrollable shell and collapsible HUD; no negative scene size. At 200% text scale reflow to compact/sheet, no fixed-height clipped text, scrolling allowed. Safe-area inset measured by platform, never assume zero.

Desktop 1280x720 (usable):
```
[ cash / reserved | gross expenses net | counts length | speed fuel ]
[ train scene 916 x 512                 ][ panel 320 x 512          ]
[ front middle rear | index | zoom | world progress | warnings     ]
```
Phone 390x844 (usable):
```
[ cash | net | count | world ]
[ expand details: fuel / speed / condition ]
[             TRAIN VIEW              ]
[ front | middle | rear | index / zoom ]
[ next milestone / warnings ]
[ Cars | Engines | More ]
[ sheet when opened: title/back, scroll content, confirm/cancel ]
```
Footer uses adaptive wrapping or More menu; no horizontal overflow. Panel contents use vertical list/detail, not squeezed desktop table. Desktop keyboard focus travels header→scene→navigation→panel→footer, modal focus trapped/restored.

## UI-03 (R/P) — Management screen contracts
Each screen accessible via Cars, Engines, Cargo, Research, World, Auto or More; screen IDs stable UI labels only. List/detail and search/filter are virtualized; show locked items with reason and prerequisites. Every action shows actual quote vs projection, currency/RP units, resulting train length/speed/energy and eligibility as applicable.

| Screen | Required content | Navigation flow |
|---|---|---|
| Stock | C01–C12, locked filter, price, quantity, capacity | Select→quote→confirm→receipt |
| Engines | L01–L09, power/traction, fuel, projected speed | Select→quote→confirm→receipt |
| Inspect | Exact serial/index, family, level, load, condition, basis | Select→detail→back |
| Composition | Ordered run list, count, mass, exact range and gap | Select range→move preview→confirm; sale separate |
| Cargo | Eight active classes, utilization, load and reservations | Set utilization→preview→apply |
| Contracts | Offers, active/terminal tabs, capacity, work, deadline, reward | Accept or cancel explicitly→receipt |
| Research | 138 nodes, search/filter, parents, RP, queue, duration | Node→reserve RP→queue; cancel with refund preview |
| Upgrades | Family/level, exact range, prerequisite, cash cost | Quote→confirm; conversion separate successor preview |
| Manufacturing | 21 recipes, work, reserved cash, queue and blocked reason | Recipe→quantity→reserve→queue; cancel preview |
| Automation | Six tiers, policies, allowlist, priority, budgets, reserve, offline flags | Enable explicitly→preview cap→apply; stop all |
| Infrastructure | Owned I00–I18, optional levels, route profile, cost | Select→quote→confirm |
| World | 18 fixed milestones + frontier, current length, earned and eligible | Select eligible environment→compatibility check→enter |
| Recovery | Cause, restricted credit, package cost/work, depot, original route | Work→package preview→authorize→resume |
| Offline summary | Elapsed/credited/discarded, receipts, gross/expense/net, RP, output, contracts, recovery | Review committed summary→dismiss |
| Statistics | Lifetime receipts, distance versus physical length, counts | Filter→exact value |
| Settings | Input, text, contrast, motion, audio, performance, save/export/help | Apply setting; destructive save action separate |

Research view reads all 138 catalog IDs from TT-01, grouped by branch/family, dependency list and graph optional; accessible list mandatory, no graph-only controls. Recipe picker reads all 21 MF-01 rows; tier selector A01–A06; world reads M01–M18 plus compact frontier and E00 recovery. No duplicate UI-side catalog or formulas. Show next unearned threshold from WP-02, exact index and values per navigation.

## UI-04 (R) — Command lifecycle
Idle→edit→validate→quoted→confirm→pending→receipt or rejected. Quote includes revision, catalog version, quantity, price, reserve/available impact, projected constraints and warnings; exact amounts inspectable. Confirm sends one authoritative command with ID, disables repeat until receipt; stale quote returns to edit and requires new confirmation, no silent price change. Reject keeps input and focus, reason/action; successful receipt updates authoritative snapshot only, no optimistic stock/cash. Cancel before submission no mutation; pending cannot imply cancellation unless authoritative command supports it. Explicit confirmations for sales, fuel discard, contract cancellation, conversions, recovery package and destructive save actions. Automation uses same authorization, no hidden spend; settings explain persistent budgets and offline opt-in. 
