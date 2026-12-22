from django.test import SimpleTestCase, TestCase
from django.urls import reverse

from . import utils


class PasswordUtilityTests(SimpleTestCase):
    def test_generate_password_excludes_similar_characters(self):
        password = utils.generate_password(
            64,
            use_upper=True,
            use_lower=True,
            use_numbers=True,
            use_symbols=False,
            exclude_similar=True,
        )

        self.assertFalse(set(password) & utils.SIMILAR_CHARS)

    def test_generate_password_excludes_ambiguous_symbols(self):
        password = utils.generate_password(
            64,
            use_upper=False,
            use_lower=False,
            use_numbers=False,
            use_symbols=True,
            exclude_ambiguous=True,
        )

        self.assertTrue(set(password))
        self.assertFalse(set(password) & utils.AMBIGUOUS_CHARS)

    def test_generate_password_invalid_length_defaults(self):
        password = utils.generate_password("invalid")
        self.assertEqual(len(password), 16)

    def test_generate_passphrase_invalid_word_count_defaults(self):
        passphrase = utils.generate_passphrase("invalid")
        self.assertEqual(len(passphrase.split("-")), 5)

    def test_audit_password_handles_empty_input(self):
        result = utils.audit_password("")
        self.assertEqual(result["length"], 0)
        self.assertEqual(result["strength_label"], "Empty")


class GeneratorViewTests(TestCase):
    def test_generate_password_endpoint(self):
        response = self.client.get(reverse("generate_password"), {
            "length": 16,
            "count": 2,
            "use_upper": "1",
            "use_lower": "1",
            "use_numbers": "1",
            "use_symbols": "1",
        })

        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(len(data["passwords"]), 2)
        self.assertEqual(data["length"], 16)

    def test_audit_password_endpoint_accepts_post(self):
        response = self.client.post(reverse("audit_password"), {
            "password": "Test@1234",
        })

        self.assertEqual(response.status_code, 200)
        self.assertIn("strength_label", response.json())

    def test_audit_password_endpoint_rejects_get(self):
        response = self.client.get(reverse("audit_password"))
        self.assertEqual(response.status_code, 405)

    def test_passphrase_endpoint_clamps_word_count(self):
        response = self.client.get(reverse("generate_passphrase"), {
            "words": 100,
            "separator": "-",
        })

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            len(response.json()["passphrase"].split("-")),
            8,
        )
