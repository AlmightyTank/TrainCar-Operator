extends RefCounted

const PATH := "res://config/foundation.json"
const MAX_BYTES := 4096
const KEYS := ["schema", "diagnostic_capacity", "diagnostic_record_bytes", "storage_namespace", "ruleset", "gameplay_enabled"]

static func validate(value: Variant) -> Dictionary:
	if typeof(value) != TYPE_DICTIONARY:
		return {"ok": false, "code": "CONFIG_SHAPE"}
	var d: Dictionary = value
	if d.size() != KEYS.size():
		return {"ok": false, "code": "CONFIG_FIELDS"}
	for key in KEYS:
		if not d.has(key):
			return {"ok": false, "code": "CONFIG_FIELDS"}
	for key in ["schema", "diagnostic_capacity", "diagnostic_record_bytes"]:
		if typeof(d[key]) not in [TYPE_INT, TYPE_FLOAT]:
			return {"ok": false, "code": "CONFIG_VALUE"}
	if d.schema != 1 or d.diagnostic_capacity != 256 or d.diagnostic_record_bytes != 2048:
		return {"ok": false, "code": "CONFIG_VALUE"}
	if typeof(d.storage_namespace) != TYPE_STRING or d.storage_namespace != "foundation-v1":
		return {"ok": false, "code": "CONFIG_NAMESPACE"}
	if typeof(d.ruleset) != TYPE_STRING or d.ruleset != "balance-v2-design":
		return {"ok": false, "code": "CONFIG_RULESET"}
	if typeof(d.gameplay_enabled) != TYPE_BOOL or d.gameplay_enabled:
		return {"ok": false, "code": "CONFIG_GAMEPLAY_DISABLED"}
	return {"ok": true, "value": d.duplicate(true)}

static func load_project() -> Dictionary:
	var file := FileAccess.open(PATH, FileAccess.READ)
	if file == null:
		return {"ok": false, "code": "CONFIG_MISSING"}
	if file.get_length() > MAX_BYTES:
		return {"ok": false, "code": "CONFIG_OVERSIZE"}
	var raw := file.get_as_text()
	file.close()
	var parser := JSON.new()
	if parser.parse(raw) != OK:
		return {"ok": false, "code": "CONFIG_PARSE"}
	return validate(parser.data)
