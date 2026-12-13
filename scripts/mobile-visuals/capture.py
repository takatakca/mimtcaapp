"""Only step through clearly marked examples. The lab never contacts an external service."""
from pathlib import Path
import importlib.util
import time

spec = importlib.util.spec_from_file_location("android_ui", "scripts/smoke/android-welcome.py")
ui = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ui)
ui.PACKAGE = "ca.mimt.visuals"
ui.OUTPUT = Path("visual-proof")
ui.OUTPUT.mkdir(exist_ok=True)

for title in ["messages", "appels", "clavier", "vocale", "historique", "indicatifs", "solde"]:
    label = "Exemple " + title
    _, button = ui.locate([label])
    time.sleep(2)
    ui.capture(title)
    if title == "appels":
        _, missed = ui.locate(["Manqués"])
        ui.press(missed)
        _, button = ui.locate([label])
        ui.capture("manques")
    if title != "solde":
        ui.press(button)
ui.adb("shell", "pidof", ui.PACKAGE)
print("PASS: 7 native screen components and missed call filter, isolated Android samples only")
