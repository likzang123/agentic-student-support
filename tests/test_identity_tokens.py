
import unittest

from datetime import (
    datetime,
    timedelta,
    timezone
)

from unittest.mock import patch

from backend.app.config import settings

from backend.app.security.tokens import (
    generate_identity_token,
    is_valid_token_format,
    hash_identity_token,
    verify_identity_token,
    get_utc_now,
    calculate_token_expiry,
    is_token_expired
)


class TestIdentityTokens(unittest.TestCase):
    """
    Automated unit tests for identity credential utilities.
    """

    # ========================================================
    # Token generation tests
    # ========================================================

    def test_token_generation(self):

        token = generate_identity_token()

        self.assertIsInstance(token, str)
        self.assertTrue(token)
        self.assertTrue(is_valid_token_format(token))

    def test_default_token_length(self):

        with patch.object(
            settings,
            "identity_token_bytes",
            32
        ):

            token = generate_identity_token()

            self.assertEqual(len(token), 43)

    def test_maximum_token_length(self):

        with patch.object(
            settings,
            "identity_token_bytes",
            64
        ):

            token = generate_identity_token()

            self.assertEqual(len(token), 86)
            self.assertTrue(is_valid_token_format(token))

    def test_token_uniqueness(self):

        tokens = {
            generate_identity_token()
            for _ in range(1000)
        }

        self.assertEqual(len(tokens), 1000)

    # ========================================================
    # Token format validation tests
    # ========================================================

    def test_valid_token_format(self):

        token = generate_identity_token()

        self.assertTrue(
            is_valid_token_format(token)
        )

    def test_invalid_token_format(self):

        self.assertFalse(
            is_valid_token_format("invalid-token")
        )

    def test_empty_token(self):

        self.assertFalse(
            is_valid_token_format("")
        )

    def test_invalid_token_characters(self):

        token = "!" * 43

        self.assertFalse(
            is_valid_token_format(token)
        )

    def test_token_with_whitespace(self):

        token = generate_identity_token()

        self.assertFalse(
            is_valid_token_format(" " + token)
        )

    def test_non_string_token(self):

        self.assertFalse(
            is_valid_token_format(None)
        )

    # ========================================================
    # Token hashing tests
    # ========================================================

    def test_token_hash_length(self):

        token = generate_identity_token()

        digest = hash_identity_token(token)

        self.assertEqual(len(digest), 64)

    def test_token_hash_consistency(self):

        token = generate_identity_token()

        first_hash = hash_identity_token(token)
        second_hash = hash_identity_token(token)

        self.assertEqual(first_hash, second_hash)

    def test_raw_token_differs_from_hash(self):

        token = generate_identity_token()

        digest = hash_identity_token(token)

        self.assertNotEqual(token, digest)

    def test_invalid_token_hashing(self):

        with self.assertRaises(ValueError):

            hash_identity_token("invalid-token")

    # ========================================================
    # Token verification tests
    # ========================================================

    def test_correct_token_verification(self):

        token = generate_identity_token()

        digest = hash_identity_token(token)

        self.assertTrue(
            verify_identity_token(token, digest)
        )

    def test_incorrect_token_verification(self):

        token = generate_identity_token()

        different_token = generate_identity_token()

        digest = hash_identity_token(token)

        self.assertFalse(
            verify_identity_token(
                different_token,
                digest
            )
        )

    def test_invalid_hash_verification(self):

        token = generate_identity_token()

        self.assertFalse(
            verify_identity_token(
                token,
                "invalid-hash"
            )
        )

    def test_invalid_token_verification(self):

        token = generate_identity_token()

        digest = hash_identity_token(token)

        self.assertFalse(
            verify_identity_token(
                "invalid-token",
                digest
            )
        )

    # ========================================================
    # Timestamp and expiration tests
    # ========================================================

    def test_utc_timestamp(self):

        timestamp = get_utc_now()

        self.assertIsNotNone(timestamp.tzinfo)

        self.assertEqual(
            timestamp.utcoffset(),
            timedelta(0)
        )

    def test_configured_expiration_period(self):

        created_at = get_utc_now()

        expires_at = calculate_token_expiry(
            created_at
        )

        self.assertEqual(
            expires_at - created_at,
            timedelta(
                days=settings.identity_token_expiry_days
            )
        )

    def test_new_token_not_expired(self):

        expires_at = calculate_token_expiry()

        self.assertFalse(
            is_token_expired(expires_at)
        )

    def test_expired_token(self):

        expires_at = (
            get_utc_now() - timedelta(days=1)
        )

        self.assertTrue(
            is_token_expired(expires_at)
        )

    def test_expiration_boundary(self):

        current_time = datetime(
            2026, 1, 1,
            tzinfo=timezone.utc
        )

        with patch(
            "backend.app.security.tokens.get_utc_now",
            return_value=current_time
        ):

            self.assertTrue(
                is_token_expired(current_time)
            )

    def test_naive_expiration_timestamp(self):

        expires_at = (
            get_utc_now() + timedelta(days=1)
        ).replace(tzinfo=None)

        self.assertFalse(
            is_token_expired(expires_at)
        )

    def test_naive_creation_timestamp_rejected(self):

        created_at = datetime(
            2026, 1, 1
        )

        with self.assertRaises(ValueError):

            calculate_token_expiry(created_at)


if __name__ == "__main__":

    unittest.main()
