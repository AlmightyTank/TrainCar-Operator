extends RefCounted

# Foundation only: do not create or overwrite saves, claim durability, or permit offline settlement.
static func inspect(namespace: String) -> Dictionary:
	if namespace != "foundation-v1":
		return {"ok": false, "code": "STORAGE_PATH"}
	if OS.has_feature("web"):
		return {"ok": true, "status": "Session only — browser persistence and tab lease unverified."}
	var path := "user://" + namespace
	var absolute := ProjectSettings.globalize_path(path)
	var error := DirAccess.make_dir_recursive_absolute(absolute)
	if error != OK and error != ERR_ALREADY_EXISTS:
		return {"ok": false, "code": "STORAGE_CREATE"}
	if DirAccess.open(path) == null:
		return {"ok": false, "code": "STORAGE_OPEN"}
	return {"ok": true, "status": "Private directory available; save durability unverified."}
