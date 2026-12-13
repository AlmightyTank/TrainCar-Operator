extends RefCounted

const Config = preload("res://src/application/foundation_config.gd")
const Storage = preload("res://src/platform/storage_probe.gd")
const Diagnostics = preload("res://src/application/diagnostics.gd")

static func inspect() -> Dictionary:
	var diag = Diagnostics.new()
	var engine: Dictionary = Engine.get_version_info()
	if int(engine.get("major", 0)) != 4 or int(engine.get("minor", 0)) != 8 or int(engine.get("patch", -1)) != 0 or String(engine.get("status", "")) != "stable":
		diag.record("ENGINE_PIN_MISMATCH")
		return {"ok": false, "code": "ENGINE_PIN_MISMATCH"}
	var config: Dictionary = Config.load_project()
	if not config.ok:
		diag.record(config.code)
		return config
	var storage: Dictionary = Storage.inspect(config.value.storage_namespace)
	if not storage.ok:
		diag.record(storage.code)
		return storage
	return {"ok": true, "code": "FOUNDATION_READY", "storage_status": storage.status}
