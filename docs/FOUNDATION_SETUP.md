# v0.0I — Local foundation setup
Engine pin: Godot 4.8-stable standard, matching 4.8.stable export templates, Compatibility. Official release: https://godotengine.org/download/archive/4.8-stable/ (10 Dec 2026). No engine or template binaries vendored. Install locally and verify official release hashes before use. Python 3.11+ stdlib only. No automatic downloads or network required for validation after installation.

## Local checks
From repository root:
```sh
python tools/validate_foundation.py
python tools/validate_foundation.py --godot /path/to/godot
```
Windows example: `py -3 tools/validate_foundation.py --godot "C:\\Godot\\Godot_v4.8-stable_win64_console.exe"`.
The runtime runner checks exact version, headless editor import, test script and placeholder scene smoke. Static-only command does not imply runtime success. The foundation never creates gameplay saves, runs ticks, earns rewards or enables offline settlement. Existing user data untouched. Web explicitly session-only; native only directory availability, not durability.

## Local exports (not executed)
Install matching official templates in editor. Android requires locally installed compatible JDK/SDK and debug signing configuration; no secrets committed, no network permission. Create build directories first. Run locally:
```sh
godot --headless --path . --export-debug Windows build/windows/TrainCarOperator.exe
godot --headless --path . --export-debug Android build/android/TrainCarOperator.apk
godot --headless --path . --export-debug Web build/web/index.html
```
Run Windows executable on x64 Windows; install APK on actual arm64 Android test device; serve Web locally via static HTTP and open in WebGL2 Chromium/Firefox, no deployment. Record actual OS/device/browser/engine/template versions and logs. Validate startup failure UI, permissions, lifecycle and storage. No actual export verified here; options may need pinned engine correction. PB performance baseline requires actual device, future simulation fixtures not implemented. No broad storage permissions or telemetry.

## Architecture and boundaries
src/core reserved for pure domain; application has configuration and bounded redacted diagnostics; platform has read-only/no-save directory probe; presentation reserved; bootstrap placeholder scene. No global mutable simulation state, no executable save decoder, no account/network. TA-02 full lifecycle, writer lease and save restoration are future implementation gates; do not silently create genesis. Configuration schema1 allowlists fields and safe fixed namespace, no gameplay enable flag. JSON duplicate-key strictness belongs to future SP decoder; current config parser does not establish strict canonical save decoding. Engine mismatch or config/storage failure blocks startup. Diagnostic ring holds bounded codes only, no full paths or secret payloads. Future versioned saves separate from foundation namespace.

## Acceptance evidence
Static connector checks [results](acceptance/V0.0I_STATIC_RESULTS.json) were executed against commit 7083ddbd5a454e694f31786284501835e00db349. No Godot executable available in current container (checked godot/godot4); no local pinned engine smoke/export executed. Python harness committed but not executed against checkout in container. [Acceptance](acceptance/V0.0I_ACCEPTANCE.md). No CI or paid services.
