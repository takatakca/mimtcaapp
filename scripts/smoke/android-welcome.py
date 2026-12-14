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


def handle_launcher_dialog(nodes, allow_wait=True):
    """Wait only for a known Android system launcher dialog, never a MIMT error."""
    if not any(el.get("package") == "android" and el.get("text") in {
        "Quickstep isn't responding", "Quickstep isn’t responding",
        "System UI isn't responding", "System UI isn’t responding",
        "Pixel Launcher isn't responding", "Pixel Launcher isn’t responding",
    } for el in nodes):
        return False
    wait = next((el for el in nodes if el.get("package") == "android"
                 and el.get("text") == "Wait" and el.get("enabled") == "true"), None)
    if allow_wait and wait is not None:
        press(wait)
    print("Waiting for the Android launcher")
    return True


def wait_for_area_input(attempts=6, retry_delay=1, capture_failure=True, allow_launcher_wait=True):
    """Allow bounded UI transitions; never select an ambiguous or foreign input."""
    reason = "no UI snapshot"
    launcher_wait_attempted = False
    for attempt in range(attempts):
        try:
            adb("shell", "uiautomator", "dump", "/sdcard/mimt-ui.xml")
            root = ET.fromstring(adb("exec-out", "cat", "/sdcard/mimt-ui.xml"))
            nodes = list(root.iter("node"))
            if handle_launcher_dialog(
                nodes, allow_wait=allow_launcher_wait and not launcher_wait_attempted
            ):
                launcher_wait_attempted = True
                reason = "Android launcher dialog"
            else:
                inputs = [n for n in nodes if n.get("package") == PACKAGE
                          and n.get("class") == "android.widget.EditText"]
                if len(inputs) == 1:
                    return inputs[0]
                reason = f"{len(inputs)} MIMT EditText nodes"
        except (ET.ParseError, subprocess.SubprocessError) as error:
            reason = type(error).__name__
        if attempt + 1 < attempts and retry_delay > 0:
            time.sleep(retry_delay)
    print(f"Area input discovery failed after {attempts} attempts: {reason}")
    if capture_failure:
        capture("unexpected-area-input")
    raise RuntimeError(f"Expected one native area code input ({reason})")


def locate(labels, scroll=False):
    """Read the current Android UI, never press guessed coordinates or a provider button."""
    launcher_wait_attempted = False
    launcher_dialog_active = False
    for _ in range(20):
        try:
            adb("shell", "uiautomator", "dump", "/sdcard/mimt-ui.xml")
            root = ET.fromstring(adb("exec-out", "cat", "/sdcard/mimt-ui.xml"))
            # On this empty Android 35 AVD the native voice SDK may request microphone,
            # nearby devices and notification access. Exercise the denied path. Never grant.
            nodes = list(root.iter("node"))
            # A cold AOSP launcher can miss its first frame on a hosted CPU. Allow only
            # Android's own launcher or System UI to finish. Never suppress a MIMT error.
            if handle_launcher_dialog(nodes, allow_wait=not launcher_wait_attempted):
                launcher_wait_attempted = True
                launcher_dialog_active = True
                time.sleep(3)
                continue
            launcher_dialog_active = False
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
            launcher_dialog_active = False
        time.sleep(1)
    if launcher_dialog_active:
        capture("android-launcher-anr")
        raise RuntimeError("Android system launcher remained unresponsive after bounded UI polls")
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


def availability_state(nodes, expected="514"):
    """Do not retain phone numbers or equate an outage with an empty inventory."""
    labels = {node.get(k, "") for node in nodes if node.get("package") == PACKAGE
              for k in ("text", "content-desc")}
    codes = [match[1] for label in labels
             if (match := re.fullmatch(r"(?:\()?([2-9]\d{2})\)?[ \u00a0-][2-9]\d{2}[- ]\d{4}", label))]
    if any(code != expected for code in codes):
        raise RuntimeError("Out-of-area guest number")
    failed = any(label.startswith(("Impossible de vérifier les disponibilités.",
                                    "Unable to check availability.")) for label in labels)
    empty = any(label.startswith(("Aucun numéro disponible pour cet indicatif.",
                                   "No numbers available for this area code.")) for label in labels)
    if sum((bool(codes), failed, empty)) > 1:
        raise RuntimeError("Inconsistent guest inventory")
    if failed and labels.intersection({"Réessayer", "Try again"}):
        return "unavailable", 0
    if empty:
        return "empty", 0
    if codes:
        return "inventory", len(codes)
    return "loading", 0


def change_area(lang):
    label = "Changer d’indicatif" if lang == "fr" else "Change area code"
    _, button = locate([label, label.replace("’", "'")], scroll=True)
    press(button)
    locate(["5 1 4"])


def inventory_evidence(lang, code):
    heading = RESULTS[lang].replace("514", code)
    state, count = "loading", 0
    nodes = []
    launcher_wait_attempted = False
    launcher_dialog_active = False
    # Inspect the terminal state before requiring a results heading: unavailable and
    # empty inventory have explicit, different messages and are not successful inventory.
    for attempt in range(12):
        try:
            adb("shell", "uiautomator", "dump", "/sdcard/mimt-ui.xml")
            root = ET.fromstring(adb("exec-out", "cat", "/sdcard/mimt-ui.xml"))
            nodes = list(root.iter("node"))
            if handle_launcher_dialog(nodes, allow_wait=not launcher_wait_attempted):
                launcher_wait_attempted = True
                launcher_dialog_active = True
            else:
                launcher_dialog_active = False
                state, count = availability_state(nodes, code)
                if state != "loading":
                    break
        except (ET.ParseError, subprocess.SubprocessError):
            state = "loading"
            launcher_dialog_active = False
        if attempt + 1 < 12:
            time.sleep(1)
    if state == "loading":
        capture("unexpected-screen")
        if launcher_dialog_active:
            raise RuntimeError("Android system launcher remained unresponsive during guest inventory search")
        raise RuntimeError("No terminal area-code search state")
    labels = {node.get(k, "") for node in nodes if node.get("package") == PACKAGE
              for k in ("text", "content-desc")}
    if state == "inventory" and heading not in labels:
        capture("unexpected-screen")
        raise RuntimeError("Guest inventory results heading is missing")
    print("Guest search", code + ", visible matches:", count, "state:", state)
    capture("area-" + code + "-" + lang)
    return state, count


def wait_for_area_value(expected, attempts=6):
    """Poll one exact text prefix after a key event; never resend a key."""
    observed = ""
    for attempt in range(attempts):
        entry = wait_for_area_input()
        observed = entry.get("text", "")
        if observed == expected:
            return entry
        if attempt + 1 < attempts:
            time.sleep(0.5)
    capture("unexpected-screen")
    raise RuntimeError(
        f"Android did not retain every digit (expected {expected!r}, observed {observed!r})"
    )


def wait_for_area_ready(expected_values, attempts=6):
    """Wait for the unique native field to retain focus and the exact prior prefix."""
    reason = "area input is not focused"
    for attempt in range(attempts):
        try:
            entry = wait_for_area_input(
                attempts=1, retry_delay=0, capture_failure=False,
                allow_launcher_wait=attempt == 0
            )
        except RuntimeError as error:
            reason = str(error)
        else:
            observed = entry.get("text", "")
            if entry.get("focused") == "true" and observed in expected_values:
                return entry
            if entry.get("focused") != "true":
                reason = "area input is not focused"
            else:
                reason = f"area input has unexpected prefix {observed!r}"
        if attempt + 1 < attempts:
            time.sleep(0.5)
    capture("unexpected-area-input")
    raise RuntimeError(f"Area input not ready before keyevent ({reason})")


def type_area(value):
    # Reproduce the Android first-layout select-all regression, asserting each digit.
    if value not in {"51", "999", "438"}:
        raise ValueError("Only area code samples")
    entry = wait_for_area_input()
    if entry.get("text", "") not in ("", "514"):
        raise RuntimeError("Expected empty area code input")
    press(entry)
    time.sleep(1)
    for i, digit in enumerate(value):
        expected = ("", "514") if i == 0 else (value[:i],)
        # A stale/unfocused field must never receive the next digit.
        wait_for_area_ready(expected)
        adb("shell", "input", "keyevent", "KEYCODE_" + digit)
        wait_for_area_value(value[:i+1])

def check_keypad(lang):
    short = "Complétez les trois chiffres." if lang == "fr" else "Enter all three digits."
    unknown = ("Cet indicatif canadien n’est pas offert. Choisissez un autre indicatif." if lang == "fr"
               else "This area code is not offered. Choose another Canadian area code.")
    for value, label in (("51", short), ("999", unknown)):
        type_area(value)
        locate([label, label.replace("’", "'")])
        capture("invalid-" + value + "-" + lang)
        change_area(lang)
    type_area("438")
    inventory_evidence(lang, "438")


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
    inventory_evidence(second, "514")
    change_area(second)
    check_keypad(second)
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
    _, back = locate([BACK[second]])
    _, title = locate(["Connexion par texto", "Sign in by text"])
    if int(re.findall(r"\d+", back.get("bounds", ""))[3]) > int(re.findall(r"\d+", title.get("bounds", ""))[1]):
        raise RuntimeError("Back control overlaps the registration title")
    capture("signup-" + second)
    adb("shell", "pidof", PACKAGE)
    print(f"PASS {PACKAGE}: FR, EN, Premium, area code, phone status, sign-in, registration form")


if __name__ == "__main__":
    main()
