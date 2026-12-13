"""Inspect only the isolated offline samples. Never log UI content, exception text or system logs."""
from pathlib import Path
import importlib.util
import time
import xml.etree.ElementTree as ET

spec = importlib.util.spec_from_file_location("android_ui", "scripts/smoke/android-welcome.py")
ui = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ui)
ui.PACKAGE = "ca.mimt.visuals"
ui.OUTPUT = Path("visual-proof")
ui.OUTPUT.mkdir(exist_ok=True)
# The shared locator would otherwise archive the launcher if the sample process exited.
save = ui.capture
ui.capture = lambda _: None

# Confirm content in addition to the separate control bar. A blank scene must fail.
checks = {
    "messages": "bibliothèque",
    "appels": "0:54",
    "manques": "2 sur 4 appels chargés",
    "clavier": "31 min sortantes",
    "vocale": "confirmer la livraison",
    "historique": "Texto reçu",
    "solde": "Raccrocher",
}
failures = []


def capture(title, name):
    for attempt in range(4):
        _, button = ui.locate(["Exemple " + title])
        # locate() just read this snapshot. Discard everything outside the mock package.
        tree = ET.fromstring(ui.adb("exec-out", "cat", "/sdcard/mimt-ui.xml"))
        labels = [node.get(key, "") for node in tree.iter("node") if node.get("package") == ui.PACKAGE
                  for key in ("text", "content-desc")]
        failure = next((kind for kind in ("type", "plage", "rendu")
                        if "Erreur exemple " + kind in labels), None)
        if failure:
            break
        if any(checks[name] in value for value in labels):
            save(name)
            return button, True
        time.sleep(1)
    failures.append(name + " (" + (failure or "contenu absent") + ")")
    save("echec-" + name)
    return button, False


for title in ["messages", "appels", "clavier", "vocale", "historique", "solde"]:
    # Wait out first mount, localization and the dialer's delayed price lookup.
    ui.locate(["Exemple " + title])
    time.sleep(1)
    button, ready = capture(title, title)
    if title == "appels" and ready:
        _, missed = ui.locate(["Manqués"])
        ui.press(missed)
        button, _ = capture(title, "manques")
    if title != "solde":
        ui.press(button)

ui.adb("shell", "pidof", ui.PACKAGE)
if failures:
    raise RuntimeError("Échecs du laboratoire • " + ", ".join(failures))
print("PASS: 6 native components and missed call filter, isolated samples only")
