extends RefCounted

const CAPACITY := 256
const MAX_BYTES := 2048
const CODES := ["ENGINE_PIN_MISMATCH", "CONFIG_SHAPE", "CONFIG_FIELDS", "CONFIG_VALUE", "CONFIG_NAMESPACE", "CONFIG_RULESET", "CONFIG_GAMEPLAY_DISABLED", "CONFIG_MISSING", "CONFIG_OVERSIZE", "CONFIG_PARSE", "STORAGE_PATH", "STORAGE_CREATE", "STORAGE_OPEN"]
var _records: Array[Dictionary] = []

func record(code: String) -> void:
	var safe := code if code in CODES else "UNKNOWN"
	var row := {"code": safe}
	if JSON.stringify(row).to_utf8_buffer().size() > MAX_BYTES:
		return
	if _records.size() == CAPACITY:
		_records.pop_front()
	_records.append(row)

func snapshot() -> Array[Dictionary]:
	return _records.duplicate(true)
