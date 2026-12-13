"""Check native MIMT on the job's empty emulator. No account or carrier action."""
import pathlib
import re
import subprocess
import time
import xml.etree.ElementTree as ET

PACKAGE = "ca.mimt.app"
OUTPUT = pathlib.Path("native-proof")
START = {"en": "Get started", "fr": "Commencer"}


SIGNUP = {"fr": "Recevoir un code par texto", "en": "Get a code by text message"}
PHONE_INPUT = {"fr": "Votre numéro de cellulaire", "en": "Your mobile number"}
FIND = {"fr": "Trouver un numéro", "en": "Find a number"}
RESULTS = {"fr": "Numéros disponibles · 514", "en": "Available numbers · 514"}
FREE = {"fr": "Gratuit", "en": "Free"}
PHONE = {"fr": "Vérifier mon téléphone", "en": "Check my phone"}
BACK = {"fr": "Retour", "en": "Back"}
REFRESH = {"fr": "Vérifier à nouveau", "en": "Check again"}
NUMBER = {"fr": "Numéro canadien inclus", "en": "Canadian number included"}


def adb(*args):
    return subprocess.check_output(["adb", *args], timeout=20)


def locate(labels, scroll=False):
    """Read the current Android UI, never press guessed coordinates or a provider button."""
    for _ in range(20):
        try:
            adb("shell", "uiautomator", "dump", "/sdcard/mimt-ui.xml")
            root = ET.fromstring(adb("exec-out", "cat", "/sdcard/mimt-ui.xml"))
            # On this empty Android 35 AVD the native voice SDK may request microphone,
            # nearby devices and notification access. Exercise the denied path. Never grant.
            nodes = list(root.iter("node"))
            # A cold AOSP launcher can miss its first frame on a hosted CPU. Allow only
            # Android's own launcher or System UI to finish. Never suppress a MIMT error.
            if any(el.get("package") == "android" and el.get("text") in {
                "Quickstep isn't responding", "Quickstep isn’t responding",
                "System UI isn't responding", "System UI isn’t responding",
                "Pixel Launcher isn't responding", "Pixel Launcher isn’t responding",
            } for el in nodes):
                wait = next((el for el in nodes if el.get("package") == "android"
                             and el.get("text") == "Wait" and el.get("enabled") == "true"), None)
                if wait is not None:
                    press(wait)
                    print("Waiting for the Android launcher")
                    time.sleep(3)
                    continue
            if any("MIMT" in el.get("text", "") for el in nodes):
                deny = next((el for el in nodes if el.get("package") in {
                    "com.google.android.permissioncontroller", "com.android.permissioncontroller"
                } and el.get("resource-id", "").endswith(":id/permission_deny_button")
                    and el.get("enabled") == "true"), None)
                if deny is not None:
                    press(deny)
                    print("Declined a permission on the empty emulator")
                    time.sleep(1)
                    continue
            for element in nodes:
                if element.get("package") != PACKAGE:
                    continue
                for label in labels:
                    if label in (element.get("content-desc"), element.get("text")):
                        return label, element
            if scroll:
                view = next((e for e in nodes if e.get("package") == PACKAGE and
                             e.get("scrollable") == "true" and e.get("class") == "android.widget.ScrollView"), None)
                if view is not None:
                    left, top, right, bottom = map(int, re.findall(r"\d+", view.attrib["bounds"]))
                    x = str((left + right) // 2)
                    adb("shell", "input", "swipe", x, str((top+bottom)//2 if labels[0] in BACK.values() else bottom - (bottom-top)//5),
                        x, str(bottom - 20 if labels[0] in BACK.values() else top + (bottom-top)//3), "450")
        except (ET.ParseError, subprocess.SubprocessError):
            pass
        time.sleep(1)
    capture("unexpected-screen")
    raise RuntimeError(f"No MIMT control with one of the expected labels: {labels}")


def tap(label):
    if label not in (*START.values(), *FIND.values(), "5 1 4", *FREE.values(), *PHONE.values(), *BACK.values(), "Premium", "English", "Français"):
        raise ValueError("Only pre-sign-in navigation is allowed")
    _, element = locate([label], scroll=label in (*FIND.values(), *START.values(), *PHONE.values(), *BACK.values()))
    press(element)


def press(element):
    left, top, right, bottom = map(int, re.findall(r"\d+", element.attrib["bounds"]))
    if left >= right or top >= bottom:
        raise RuntimeError("Button is outside the screen")
    adb("shell", "input", "tap", str((left + right) // 2), str((top + bottom) // 2))


def capture(name):
    data = adb("exec-out", "screencap", "-p")
    if not data.startswith(b"\x89PNG\r\n\x1a\n"):
        raise RuntimeError("No PNG capture available")
    (OUTPUT / (name + ".png")).write_bytes(data)
    print(f"Captured {PACKAGE}: {name}")


def main():
    OUTPUT.mkdir(exist_ok=True)
    initial, _ = locate(START.values())
    first, second = ("fr", "en") if initial == START["fr"] else ("en", "fr")
    capture("welcome-" + first)
    tap("English" if second == "en" else "Français")
    locate([START[second]])
    capture("welcome-" + second)
    tap("Premium")
    locate([NUMBER[second]])
    capture("premium-" + second)
    tap(FREE[second])
    tap(FIND[second])
    locate(["5 1 4"])
    capture("area-" + second)
    # Read-only guest search. Only tap the area code. Never select or reserve a phone number.
    tap("5 1 4")
    locate([RESULTS[second]])
    for _ in range(5):
        time.sleep(2)
        locate([RESULTS[second]])
        tree = ET.fromstring(adb("exec-out", "cat", "/sdcard/mimt-ui.xml"))
        labels = {n.get(k, "") for n in tree.iter("node") if n.get("package") == PACKAGE
                  for k in ("text", "content-desc")}
        if not labels.intersection({"Chargement…", "Loading…"}):
            break
    rows = [s for s in labels if re.fullmatch(r"[2-9][0-9]{2} [2-9][0-9]{2}-[0-9]{4}", s)]
    if any(not row.startswith("514 ") for row in rows):
        raise RuntimeError("Out-of-area guest number")
    print("Guest search 514, visible matches:", len(rows))
    capture("area-514-" + second)
    tap(BACK[second])
    tap(PHONE[second])
    locate([BACK[second]])
    time.sleep(6)  # Health request has a 5.5 s timeout. Do not require an online backend.
    capture("device-" + second)
    locate([REFRESH[second]], scroll=True)
    tap(BACK[second])
    tap(START[second])
    _, signup = locate([SIGNUP[second]])
    capture("signin-" + second)
    # Opens the empty registration form only. Never fill the phone field or tap Send.
    press(signup)
    locate([PHONE_INPUT[second]])
    capture("signup-" + second)
    adb("shell", "pidof", PACKAGE)
    print(f"PASS {PACKAGE}: FR, EN, Premium, area code, phone status, sign-in, registration form")


if __name__ == "__main__":
    main()
