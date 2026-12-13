extends SceneTree

const Config = preload("res://src/application/foundation_config.gd")
const Diagnostics = preload("res://src/application/diagnostics.gd")
const Storage = preload("res://src/platform/storage_probe.gd")
const Startup = preload("res://src/bootstrap/startup.gd")
var failures := 0

func check(ok: bool, name: String) -> void:
	print(("PASS " if ok else "FAIL ") + name)
	if not ok:
		failures += 1

func _initialize() -> void:
	var c: Dictionary = Config.load_project()
	check(c.ok, "packaged config")
	if c.ok:
		var bad: Dictionary = c.value.duplicate(true)
		bad.gameplay_enabled = true
		check(not Config.validate(bad).ok, "gameplay blocked")
		bad = c.value.duplicate(true)
		bad.storage_namespace = "../escape"
		check(not Config.validate(bad).ok, "path traversal rejected")
		bad = c.value.duplicate(true)
		bad.secret = "unexpected"
		check(not Config.validate(bad).ok, "unknown field rejected")
	check(not Config.validate([]).ok, "wrong type rejected")
	var ring = Diagnostics.new()
	for i in range(300):
		ring.record("secret payload")
	var records: Array[Dictionary] = ring.snapshot()
	check(records.size() == 256, "bounded diagnostic ring")
	check(records[0].code == "UNKNOWN", "redacted diagnostic code")
	records[0].code = "mutation"
	check(ring.snapshot()[0].code == "UNKNOWN", "detached diagnostic snapshot")
	check(not Storage.inspect("../escape").ok, "invalid storage namespace")
	check(Startup.inspect().ok, "startup")
	quit(0 if failures == 0 else 1)
