"""Regression tests for the source-driven homepage bulletin timestamp."""
import unittest
from scripts import build_home


class BulletinTimestampTests(unittest.TestCase):
    def test_reads_editorial_timestamp_instead_of_build_clock(self):
        page = '<h2 class="tw-h mono" id="tw-h">This week <span>· updated 30 Nov 2026, 9 AM IST</span></h2>'
        self.assertEqual(build_home.parse_bulletin_timestamp(page), "Updated 30 Nov 2026, 9 AM IST")

    def test_replaces_only_static_bulletin_field(self):
        page = '<div>Latest 23 November</div><span id="rs-live-date">Updated 24 Nov 2026, 7 PM IST</span>'
        actual = build_home.with_bulletin_timestamp(page, "Updated 30 Nov 2026, 9 AM IST")
        self.assertIn('<div>Latest 23 November</div>', actual)
        self.assertIn('id="rs-live-date">Updated 30 Nov 2026, 9 AM IST</span>', actual)
        self.assertEqual(
            build_home.with_bulletin_timestamp(actual, "Updated 30 Nov 2026, 9 AM IST"),
            actual,
        )

    def test_missing_or_invalid_source_fails_closed(self):
        for bad in ("<h2>No bulletin</h2>", '<h2 id="tw-h"><span>updated today</span></h2>'):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                build_home.parse_bulletin_timestamp(bad)

    def test_missing_home_target_fails_closed(self):
        with self.assertRaises(ValueError):
            build_home.with_bulletin_timestamp("<main>No bulletin element</main>", "Updated 30 Nov 2026, 9 AM IST")


if __name__ == "__main__":
    unittest.main()
