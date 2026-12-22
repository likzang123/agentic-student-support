
import hashlib
import re
import secrets

from datetime import (
    datetime,
    timedelta,
    timezone
)

from backend.app.config import settings


# ============================================================
# Identity token format
# ============================================================

TOKEN_PATTERN = re.compile(
    r"[A-Za-z0-9_-]{43,86}"
)


# ============================================================
# 1. Generate a secure identity token
# ============================================================

def generate_identity_token() -> str:
    """
    Generate a cryptographically secure URL-safe identity token.

    The raw token must only be returned to the authorised
    client and must not be stored in the database or logs.
    """

    return secrets.token_urlsafe(
        settings.identity_token_bytes
    )


# ============================================================
# 2. Validate identity token format
# ============================================================

def is_valid_token_format(token: str) -> bool:
    """
    Check whether a token has an acceptable format.

    Format validation does not establish authentication.
    Database verification is required separately.
    """

    if not isinstance(token, str):
        return False

    return TOKEN_PATTERN.fullmatch(token) is not None


# ============================================================
# 3. Hash an identity token
# ============================================================

def hash_identity_token(token: str) -> str:
    """
    Generate a SHA-256 digest of a valid identity token.

    Only the resulting digest should be persisted in
    the credential database.
    """

    if not is_valid_token_format(token):

        raise ValueError(
            "Invalid identity token format."
        )

    return hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()


# ============================================================
# 4. Verify a token against a stored hash
# ============================================================

def verify_identity_token(
    token: str,
    stored_hash: str
) -> bool:
    """
    Compare the supplied identity token with a stored hash.

    This function verifies token equality only.
    Expiration and revocation must also be checked.
    """

    if not is_valid_token_format(token):
        return False

    if not isinstance(stored_hash, str):
        return False

    if re.fullmatch(
        r"[0-9a-f]{64}",
        stored_hash
    ) is None:
        return False

    supplied_hash = hash_identity_token(token)

    return secrets.compare_digest(
        supplied_hash,
        stored_hash
    )


# ============================================================
# 5. Retrieve the current UTC timestamp
# ============================================================

def get_utc_now() -> datetime:
    """Return a timezone-aware UTC timestamp."""

    return datetime.now(timezone.utc)


# ============================================================
# 6. Calculate credential expiration
# ============================================================

def calculate_token_expiry(
    created_at: datetime | None = None
) -> datetime:
    """
    Calculate the expiration timestamp of an identity
    credential using the configured validity period.
    """

    if created_at is None:
        created_at = get_utc_now()

    if (
        created_at.tzinfo is None
        or created_at.utcoffset() is None
    ):
        raise ValueError(
            "Creation timestamp must include a timezone."
        )

    return created_at.astimezone(
        timezone.utc
    ) + timedelta(
        days=settings.identity_token_expiry_days
    )


# ============================================================
# 7. Check credential expiration
# ============================================================

def is_token_expired(
    expires_at: datetime
) -> bool:
    """
    Determine whether an identity credential has expired.

    SQLite may return timezone-naive timestamps.
    Stored naive timestamps are interpreted as UTC.
    """

    if (
        expires_at.tzinfo is None
        or expires_at.utcoffset() is None
    ):

        expires_at = expires_at.replace(
            tzinfo=timezone.utc
        )

    else:

        expires_at = expires_at.astimezone(
            timezone.utc
        )

    return get_utc_now() >= expires_at
