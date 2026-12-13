# v0.0G — Platform architecture
## PL-01 (R/P) — Adapters
Godot 4.x GDScript Compatibility candidate, Windows x64, Android arm64, Web single-thread baseline with WebGL2 capability check; I pins engine/export templates. No mandatory network/account/native-only dependencies. Storage user:// app-private native path; explicit file picker export/import, no broad Android storage permission. Web user:// backed by browser persistence candidate; I verifies IndexedDB, quota, sync completion and concurrent-tab lease. Private mode/eviction may lose data. If durability unavailable, session-only warning and manual export, disable rewarded catch-up until confirmed; never claim durable save. Web download/upload file picker, static asset delivery only; offline launch/cache separately tested. Android pause/stop checkpoint, Windows exit, Web visibility/page lifecycle best effort plus periodic durable checkpoint. Test actual APIs on pinned engine; no unverified guarantee.

## PL-02 (R/P) — Presentation
Detached revisioned snapshots and bounded query port. <=4Hz HUD except receipt/focus/camera; exact anchor plus local float offset NV-01. Normal 256 sprites including 32 overscan, visible 224, overview 128; low 64 including 16, visible 48, overview 64. Effects 32/8, chunks 12/6, shared atlases per VD-03. UI-02 responsive and IA keyboard/touch/44px targets; reduced motion disables ambient/parallax/crossfade. Asset failures labelled placeholders, no catalog mutation. Visual settings no gameplay effect. Actual assistive technology compatibility requires I/runtime verification.


## v0.0I pin
Godot 4.8-stable standard, matching templates, Compatibility. [Foundation setup](FOUNDATION_SETUP.md). Web session-only until IndexedDB, concurrent tab and sync proof; native directory availability is not durable save proof. Actual exports and device matrix pending. PL-03 is not defined in original G; do not invent an inherited requirement; I-AC covers platform setup.
