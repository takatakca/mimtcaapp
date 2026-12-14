"""Hermetic native area-input discovery: no emulator, network or account."""
import importlib.util
import pathlib
import unittest
from unittest.mock import patch, call
import xml.etree.ElementTree as ET

SPEC = importlib.util.spec_from_file_location(
    "android_welcome", pathlib.Path(__file__).with_name("android-welcome.py"))
smoke = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(smoke)


def input_node(text="", focused="true", package="ca.mimt.app"):
    return ET.Element("node", {"package": package, "class": "android.widget.EditText",
                               "text": text, "focused": focused})


def snapshot(*nodes):
    root = ET.Element("hierarchy")
    root.extend(nodes)
    return ET.tostring(root)


class AreaInputTests(unittest.TestCase):
    def discover(self, snapshots):
        replies = [part for tree in snapshots for part in (b"", tree)]
        with patch.object(smoke, "adb", side_effect=replies) as adb, \
             patch.object(smoke.time, "sleep"), patch.object(smoke, "press") as press, \
             patch.object(smoke, "capture") as capture:
            result = smoke.wait_for_area_input(attempts=len(snapshots))
            self.assertEqual(adb.call_count, 2 * len(snapshots))
            capture.assert_not_called()
            return result, press.call_count

    def test_transient_missing_then_unique(self):
        result, taps = self.discover([snapshot(), snapshot(input_node())])
        self.assertEqual(result.get("package"), smoke.PACKAGE)
        self.assertEqual(taps, 0)

    def test_transient_duplicate_then_unique(self):
        result, taps = self.discover([snapshot(input_node(), input_node()), snapshot(input_node("514"))])
        self.assertEqual(result.get("text"), "514")
        self.assertEqual(taps, 0)

    def test_invalid_xml_then_unique(self):
        self.discover([b"<incomplete", snapshot(input_node())])

    def test_known_launcher_dialog_is_not_an_input(self):
        dialog = ET.Element("node", {"package": "android", "text": "Pixel Launcher isn't responding"})
        wait = ET.Element("node", {"package": "android", "text": "Wait", "enabled": "true"})
        result, taps = self.discover([snapshot(dialog, wait, input_node("514")), snapshot(input_node())])
        self.assertEqual(result.get("text"), "")
        self.assertEqual(taps, 1)

    def test_persistent_missing_and_duplicate_fail(self):
        for tree, count in [(snapshot(), 0), (snapshot(input_node(), input_node()), 2),
                            (snapshot(input_node(package="other.app")), 0)]:
            with self.subTest(count=count), patch.object(smoke, "adb", side_effect=[b"", tree]*3) as adb, \
                 patch.object(smoke.time, "sleep"), patch.object(smoke, "press") as press, \
                 patch.object(smoke, "capture") as capture:
                with self.assertRaisesRegex(RuntimeError, f"{count} MIMT EditText nodes"):
                    smoke.wait_for_area_input(attempts=3)
                self.assertEqual(adb.call_count, 6)
                press.assert_not_called()
                capture.assert_called_once_with("unexpected-area-input")

    def test_wrong_focus_is_not_retried_or_accepted(self):
        with patch.object(smoke, "wait_for_area_input", side_effect=[input_node(), input_node(focused="false")]), \
             patch.object(smoke, "press"), patch.object(smoke.time, "sleep"), patch.object(smoke, "adb") as adb:
            with self.assertRaisesRegex(RuntimeError, "did not get focus"):
                smoke.type_area("51")
            adb.assert_not_called()

    def test_transient_stale_value_is_polled_until_exact_prefix(self):
        with patch.object(smoke, "wait_for_area_input", side_effect=[input_node("5"), input_node("5"), input_node("51")]) as wait, \
             patch.object(smoke.time, "sleep") as sleep, patch.object(smoke, "capture") as capture:
            result = smoke.wait_for_area_value("51", attempts=3)
            self.assertEqual(result.get("text"), "51")
            self.assertEqual(wait.call_count, 3)
            self.assertEqual(sleep.call_count, 2)
            capture.assert_not_called()

    def test_persistent_lost_digit_fails_after_bounded_poll(self):
        with patch.object(smoke, "wait_for_area_input", side_effect=[input_node("5")]*3) as wait, \
             patch.object(smoke.time, "sleep") as sleep, patch.object(smoke, "capture") as capture:
            with self.assertRaisesRegex(RuntimeError, "expected '51', observed '5'"):
                smoke.wait_for_area_value("51", attempts=3)
            self.assertEqual(wait.call_count, 3)
            self.assertEqual(sleep.call_count, 2)
            capture.assert_called_once_with("unexpected-screen")

    def test_type_area_waits_for_each_exact_prefix_once(self):
        with patch.object(smoke, "wait_for_area_input", side_effect=[input_node(), input_node()]), \
             patch.object(smoke, "wait_for_area_value", side_effect=[input_node("5"), input_node("51")]) as poll, \
             patch.object(smoke, "press"), patch.object(smoke.time, "sleep"), patch.object(smoke, "adb") as adb:
            smoke.type_area("51")
            self.assertEqual(adb.call_args_list, [
                call("shell", "input", "keyevent", "KEYCODE_5"),
                call("shell", "input", "keyevent", "KEYCODE_1"),
            ])
            self.assertEqual(poll.call_args_list, [call("5"), call("51")])

if __name__ == "__main__":
    unittest.main()
