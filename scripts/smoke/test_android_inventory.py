"""Read-only checks for the Android area-code proof, without a device."""
import runpy
import unittest
from pathlib import Path

class InventoryProofTest(unittest.TestCase):
    parser = staticmethod(runpy.run_path(str(Path(__file__).with_name("android-welcome.py")))["availability_state"])

    def state(self, *labels):
        return self.parser([{"package": "ca.mimt.app", "text": label} for label in labels])

    def test_spinner_and_unlabelled_controls_are_not_success(self):
        self.assertEqual(self.state("Chargement…"), ("loading", 0))
        self.assertEqual(self.state("Numéros disponibles · 514"), ("loading", 0))
        self.assertEqual(self.state("Impossible de vérifier les disponibilités."), ("loading", 0))

    def test_outage_requires_a_retry_control(self):
        self.assertEqual(self.state("Impossible de vérifier les disponibilités. Réessayez dans un instant.", "Réessayer"), ("unavailable", 0))
        self.assertEqual(self.state("Unable to check availability.", "Try again"), ("unavailable", 0))

    def test_no_inventory_matches_are_distinct_from_unavailability(self):
        self.assertEqual(self.state("Aucun numéro disponible pour cet indicatif."), ("empty", 0))
        self.assertEqual(self.state("No numbers available for this area code."), ("empty", 0))

    def test_counts_only_guest_results(self):
        self.assertEqual(self.state("514 555-0100", "514 555-0101"), ("inventory", 2))
        self.assertEqual(self.parser([{"package":"android","text":"514 555-0100"}]), ("loading", 0))

    def test_only_requested_prefix_after_manual_entry(self):
        row = {"package": "ca.mimt.app", "text": "438 555-0101"}
        self.assertEqual(self.parser([row], "438"), ("inventory", 1))
        with self.assertRaises(RuntimeError):
            self.parser([row], "514")

    def test_wrong_area_or_contradictory_response_fails(self):
        with self.assertRaises(RuntimeError):
            self.state("438 555-0100", "514 555-0101")
        with self.assertRaises(RuntimeError):
            self.state("Unable to check availability.", "Try again", "514 555-0100")


if __name__ == "__main__":
    unittest.main()
