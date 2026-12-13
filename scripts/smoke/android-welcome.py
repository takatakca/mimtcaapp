"""Check native MIMT on the job's empty emulator. No account or carrier action."""
import pathlib
import re
import subprocess
import time
import xml.etree.ElementTree as ET

PACKAGE = "ca.mimt.app"
OUTPUT = pathlib.Path("native-proof")
START = {"en": "Get started", "fr": "Commencer"}


def adb(*args):
    return subprocess.check_output(["adb", *args], timeout=20)


def locate(labels):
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
        except (ET.ParseError, subprocess.SubprocessError):
            pass
        time.sleep(1)
    capture("unexpected-screen")
    raise RuntimeError(f"No MIMT control with one of the expected labels: {labels}")


def tap(label):
    if label not in (*START.values(), "English", "Français"):
        raise ValueError("Only language and welcome controls are allowed")
    _, element = locate([label])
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
    tap(START[second])
    locate(["Get a code by text message" if second == "en" else "Recevoir un code par texto"])
    capture("signin-" + second)
    adb("shell", "pidof", PACKAGE)
    print(f"PASS {PACKAGE}: FR, EN, sign-in")


if __name__ == "__main__":
    main()
