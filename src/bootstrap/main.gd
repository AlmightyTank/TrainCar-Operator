extends Control

const Startup = preload("res://src/bootstrap/startup.gd")

func _ready() -> void:
	var result: Dictionary = Startup.inspect()
	var status: Label = $Center/Status
	if result.ok:
		status.text = "TrainCar Operator — v0.0I\nFoundation ready (gameplay unavailable)\n" + result.storage_status
	else:
		status.text = "TrainCar Operator — startup blocked\n" + result.code + "\nNo save was created or overwritten."
		push_error(result.code)
	if "--foundation-smoke" in OS.get_cmdline_user_args():
		print("FOUNDATION_SMOKE:" + ("PASS" if result.ok else "FAIL:" + result.code))
		get_tree().quit(0 if result.ok else 1)
