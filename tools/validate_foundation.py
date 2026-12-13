#!/usr/bin/env python3
"""No network, no third-party packages. Static validation always; runtime optional."""
import argparse
import configparser
import json
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]

def static():
    pin = json.loads((ROOT / "toolchain.json").read_text())
    cfg = json.loads((ROOT / "config/foundation.json").read_text())
    project = (ROOT / "project.godot").read_text()
    assert pin["engine"]["version"] == "4.8-stable"
    assert pin["engine"]["templates"] == "4.8.stable"
    assert pin["dependencies"] == [] and not pin["commercial"]
    assert cfg == {"schema": 1, "diagnostic_capacity": 256, "diagnostic_record_bytes": 2048, "storage_namespace": "foundation-v1", "ruleset": "balance-v2-design", "gameplay_enabled": False}
    assert 'renderer/rendering_method="gl_compatibility"' in project
    presets = configparser.ConfigParser(interpolation=None)
    presets.read(ROOT / "export_presets.cfg")
    assert [presets[f"preset.{i}"]["name"] for i in range(3)] == ['"Windows"', '"Android"', '"Web"']
    assert presets["preset.1.options"]["architectures/arm64-v8a"] == "true"
    assert presets["preset.1.options"]["permissions/internet"] == "false"
    assert presets["preset.2.options"]["variant/thread_support"] == "false"
    for path in [ROOT / "project.godot", *ROOT.glob("src/**/*.gd"), *ROOT.glob("src/**/*.tscn"), *ROOT.glob("tests/*.gd")]:
        for ref in re.findall(r'res://[^"\s]+', path.read_text()):
            assert (ROOT / ref[6:]).is_file(), (path, ref)
    assert not (ROOT / ".github/workflows").exists()
    print("STATIC PASS: project, toolchain, config, preset and resource checks")

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--godot", help="Path to pinned Godot executable")
    args = parser.parse_args()
    static()
    if not args.godot:
        print("RUNTIME NOT RUN: supply --godot")
        return 0
    version = subprocess.check_output([args.godot, "--version"], text=True, timeout=15).strip()
    if not re.match(r"^4\.8(?:\.0)?\.stable(?:\.|$)", version):
        raise SystemExit("ENGINE_PIN_MISMATCH: " + version)
    for cmd in [["--headless", "--path", str(ROOT), "--editor", "--import", "--quit"], ["--headless", "--path", str(ROOT), "--script", "res://tests/foundation_smoke.gd"], ["--headless", "--path", str(ROOT), "--", "--foundation-smoke"]]:
        subprocess.run([args.godot, *cmd], check=True, timeout=120)
    return 0

if __name__ == "__main__":
    sys.exit(main())
