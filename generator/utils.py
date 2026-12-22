"""
Utility functions for the KeyGuard password generator.

Passwords are generated using Python's cryptographically secure
``secrets`` module, ensuring unpredictability suitable for real-world
use. No passwords are ever stored on the server.
"""

import math
import secrets
import string

# Character pools
UPPERCASE = string.ascii_uppercase          # A-Z
LOWERCASE = string.ascii_lowercase          # a-z
DIGITS = string.digits                      # 0-9
SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?"

# Characters that look similar and may be hard to distinguish
SIMILAR_CHARS = set("Il1O0o")

# Ambiguous characters that may be confusing in some fonts
AMBIGUOUS_CHARS = set("{}[]()/\\'\"`~,;:.<>")

# Symbol pool is split partly to allow excluding ambiguous symbols.


def build_character_pool(use_upper, use_lower, use_numbers,
                         use_symbols, exclude_similar, exclude_ambiguous):
    """
    Build the combined character pool based on the selected options.

    Returns a string of characters from which the password is composed.
    """
    pool = ""

    if use_upper:
        pool += UPPERCASE
    if use_lower:
        pool += LOWERCASE
    if use_numbers:
        pool += DIGITS
    if use_symbols:
        pool += SYMBOLS

    if not pool:
        # Fallback to a safe default if nothing is selected
        pool = LOWERCASE + DIGITS

    # Remove ambiguous characters if requested
    if exclude_ambiguous:
        filtered = []
        for ch in pool:
            if ch not in AMBIGUOUS_CHARS:
                filtered.append(ch)
        pool = "".join(filtered)

    # Remove similar characters if requested
    if exclude_similar:
        filtered = []
        for ch in pool:
            if ch not in SIMILAR_CHARS:
                filtered.append(ch)
        pool = "".join(filtered)

    if not pool:
        # Safety net: never return an empty pool
        pool = LOWERCASE

    return pool


def generate_password(length, use_upper=True, use_lower=True,
                      use_numbers=True, use_symbols=True,
                      exclude_similar=False, exclude_ambiguous=False):
    """
    Generate a secure random password of the given length.

    Length is clamped to the range [8, 64].
    """
    # Clamp length to a safe range
    try:
        length = int(length)
    except (TypeError, ValueError):
        length = 16
    length = max(8, min(64, length))

    pool = build_character_pool(
        use_upper, use_lower, use_numbers,
        use_symbols, exclude_similar, exclude_ambiguous
    )

    # Ensure at least one character from each selected category is present
    guarantees = []
    if use_upper:
        guarantee_pool = UPPERCASE
        if exclude_similar:
            guarantee_pool = "".join(c for c in guarantee_pool
                                     if c not in SIMILAR_CHARS)
        if guarantee_pool:
            guarantees.append(guarantee_pool)
    if use_lower:
        guarantee_pool = LOWERCASE
        if exclude_similar:
            guarantee_pool = "".join(c for c in guarantee_pool
                                     if c not in SIMILAR_CHARS)
        if guarantee_pool:
            guarantees.append(guarantee_pool)
    if use_numbers:
        guarantee_pool = DIGITS
        if exclude_similar:
            guarantee_pool = "".join(c for c in guarantee_pool
                                     if c not in SIMILAR_CHARS)
        if guarantee_pool:
            guarantees.append(guarantee_pool)
    if use_symbols:
        # Only use symbols that were not excluded
        symbol_pool = SYMBOLS
        if exclude_ambiguous:
            symbol_pool = "".join(c for c in symbol_pool
                                  if c not in AMBIGUOUS_CHARS)
        if exclude_similar:
            symbol_pool = "".join(c for c in symbol_pool
                                  if c not in SIMILAR_CHARS)
        if symbol_pool:
            guarantees.append(symbol_pool)

    # Build the password
    chars = [secrets.choice(guarantee)
             for guarantee in guarantees if guarantee]
    remaining = length - len(chars)
    chars.extend(secrets.choice(pool) for _ in range(remaining))

    # Shuffle to avoid a predictable leading sequence
    secrets.SystemRandom().shuffle(chars)

    return "".join(chars)


def calculate_entropy(length, pool_size):
    """
    Calculate Shannon entropy of a password in bits.

    entropy = length * log2(charset_size)
    """
    if pool_size <= 0 or length <= 0:
        return 0.0
    return round(length * math.log2(pool_size), 1)


def estimate_crack_time(entropy_bits, guesses_per_second=10**10):
    """
    Estimate the time to brute-force a password at a given attack rate.

    Returns a human-readable string describing the estimated crack time.
    """
    if entropy_bits <= 0:
        return "Unknown"

    # Number of guesses needed is roughly 2^(entropy-1) on average
    guesses = 2 ** (entropy_bits - 1)
    seconds = guesses / guesses_per_second

    return format_seconds(seconds)


def classify_strength(entropy_bits):
    """
    Classify password strength based on entropy in bits.

    Returns a tuple of (label, level) where level is 0-4.
    """
    if entropy_bits < 45:
        return ("Weak", 1)
    if entropy_bits < 60:
        return ("Medium", 2)
    if entropy_bits < 80:
        return ("Strong", 3)
    return ("Very Strong", 4)


def calculate_pool_size(length, use_upper, use_lower, use_numbers,
                        use_symbols, exclude_similar, exclude_ambiguous):
    """Return the effective character pool size for entropy calculation."""
    return len(build_character_pool(
        use_upper, use_lower, use_numbers,
        use_symbols, exclude_similar, exclude_ambiguous
    ))


def format_seconds(seconds):
    """
    Convert a number of seconds into a compact human-readable duration.
    """
    if seconds < 1:
        return "Instantly"
    if seconds < 60:
        return f"{seconds:.0f} seconds"
    if seconds < 3600:
        return f"{seconds / 60:.1f} minutes"
    if seconds < 86400:
        return f"{seconds / 3600:.1f} hours"
    if seconds < 86400 * 30:
        return f"{seconds / 86400:.1f} days"
    if seconds < 86400 * 365:
        return f"{seconds / (86400 * 30):.1f} months"
    if seconds < 86400 * 365 * 100:
        return f"{seconds / (86400 * 365):.1f} years"
    if seconds < 86400 * 365 * 1000:
        return f"{seconds / (86400 * 365 * 100):.1f} centuries"
    return "Centuries"


# ---------------------------------------------------------------------------
# Passphrase word list (Diceware-style, curated for security & memorability)
# ---------------------------------------------------------------------------
PASSPHRASE_WORDS = [
    "tiger", "eagle", "falcon", "cobalt", "ruby", "raven", "wolf", "panda",
    "comet", "ember", "forge", "glacier", "harbor", "iris", "juniper", "kite",
    "lunar", "meadow", "nimbus", "ocean", "pine", "quartz", "river", "summit",
    "thunder", "velvet", "willow", "zephyr", "amber", "cedar", "drift", "grove",
    "hollow", "island", "jade", "koi", "lagoon", "maple", "nova",
    "onyx", "plum", "quest", "ridge", "stone", "tide", "ume", "vista",
    "wave", "yonder", "blaze", "canyon", "dune", "fern", "gale", "heath",
]


def generate_passphrase(word_count=5, separator="-"):
    """
    Generate a random word-based passphrase.

    More memorable than a random character password while remaining
    cryptographically secure. Returns a string like "tiger-cobalt-rain-ember".
    """
    try:
        word_count = int(word_count)
    except (TypeError, ValueError):
        word_count = 5
    word_count = max(3, min(8, word_count))
    if not isinstance(separator, str):
        separator = "-"
    words = [secrets.choice(PASSPHRASE_WORDS) for _ in range(word_count)]
    return separator.join(words)


def _real_entropy(password):
    """
    Estimate the entropy of an arbitrary password string.

    Uses the actual character pool present in the password to derive a
    per-character entropy value, which is more accurate than assuming a
    fixed charset for user-supplied passwords.
    """
    if not password:
        return 0.0
    pool_size = 0
    if any(c.islower() for c in password):
        pool_size += 26
    if any(c.isupper() for c in password):
        pool_size += 26
    if any(c.isdigit() for c in password):
        pool_size += 10
    if any(c in SYMBOLS for c in password):
        pool_size += len(SYMBOLS)
    if pool_size <= 0:
        pool_size = 1
    return round(len(password) * math.log2(pool_size), 1)


# ---------------------------------------------------------------------------
# Common / weak password detection (offline, privacy-friendly)
# ---------------------------------------------------------------------------
COMMON_PASSWORDS = {
    "123456", "password", "12345678", "qwerty", "123456789", "12345",
    "1234", "111111", "1234567", "dragon", "123123", "baseball", "abc123",
    "football", "monkey", "letmein", "696969", "shadow", "master", "666666",
    "qwertyuiop", "123321", "mustang", "1234567890", "michael", "654321",
    "superman", "1qaz2wsx", "7777777", "fuckyou", "121212",
    "000000", "qazwsx", "123qwe", "killer", "trustno1", "jordan", "jennifer",
    "zxcvbnm", "asdfgh", "hunter", "buster", "soccer", "harley", "batman",
    "andrew", "tigger", "sunshine", "iloveyou", "fuckme", "2000", "charlie",
    "robert", "thomas", "hockey", "ranger", "daniel", "starwars", "klaster",
    "112233", "george", "computer", "michelle", "jessica", "pepper",
    "1111", "zxcvbn", "555555", "11111111", "131313", "freedom", "777777",
    "pass", "fuck", "maggie", "159753", "aaaaaa", "ginger", "princess",
    "joshua", "cheese", "amanda", "summer", "love", "ashley", "6969",
    "nicole", "chelsea", "biteme", "matthew", "access", "yankees", "987654321",
    "dallas", "austin", "thunder", "taylor", "matrix", "william", "hello",
    "admin", "password1", "passw0rd", "letmein1", "welcome", "welcome1",
    "changeme", "secret", "test", "demo", "root", "toor", "administrator",
}


def detect_common_password(password):
    """
    Check whether the given password appears in a curated list of the most
    common and easily-guessed passwords.

    Returns True if the password is on the list (and should be avoided).
    """
    if not password:
        return False
    normalized = password.strip().lower()
    return normalized in COMMON_PASSWORDS


def audit_password(password):
    """
    Perform a comprehensive security audit of a user-supplied password.

    Returns a dict with:
    - length
    - entropy (bits)
    - strength label + level (1-4)
    - security score (0-100)
    - estimated crack time
    - is_common (bool)
    - character breakdown (uppercase, lowercase, numbers, symbols)
    - suggestions (list of strings)
    """
    if not password:
        return {
            "length": 0, "entropy": 0.0, "strength_level": 0,
            "strength_label": "Empty", "score": 0, "crack_time": "Unknown",
            "is_common": False, "has_uppercase": False, "has_lowercase": False,
            "has_number": False, "has_symbol": False, "suggestions": [],
        }

    length = len(password)
    entropy = _real_entropy(password)
    label, level = classify_strength(entropy)
    crack_time = estimate_crack_time(entropy)

    # Security score heuristic (0-100)
    score = 0
    score += min(30, length * 2)                    # length contribution
    if any(c.isupper() for c in password):
        score += 10
    if any(c.islower() for c in password):
        score += 10
    if any(c.isdigit() for c in password):
        score += 10
    if any(c in SYMBOLS for c in password):
        score += 15
    score += min(15, int(entropy) // 6)             # entropy contribution
    if len(set(password)) < 0.6 * length:
        score -= 10                                # low character variety
    score = max(0, min(100, score))

    is_common = detect_common_password(password)

    # Suggestions
    suggestions = []
    if is_common:
        suggestions.append("This is a commonly used password. Avoid it.")
    if length < 12:
        suggestions.append("Use at least 12 characters.")
    if length < 16:
        suggestions.append("For stronger security aim for 16+ characters.")
    if not any(c.isupper() for c in password):
        suggestions.append("Add uppercase letters (A-Z).")
    if not any(c.islower() for c in password):
        suggestions.append("Add lowercase letters (a-z).")
    if not any(c.isdigit() for c in password):
        suggestions.append("Add numbers (0-9).")
    if not any(c in SYMBOLS for c in password):
        suggestions.append("Add symbols (!@#$%^&*).")
    if len(set(password)) < 0.6 * length and length >= 8:
        suggestions.append("Avoid repeating characters for more variety.")
    if not suggestions:
        suggestions.append("Excellent password. Keep it safe and unique.")

    return {
        "length": length,
        "entropy": entropy,
        "strength_level": level,
        "strength_label": label,
        "score": score,
        "crack_time": crack_time,
        "is_common": is_common,
        "has_uppercase": any(c.isupper() for c in password),
        "has_lowercase": any(c.islower() for c in password),
        "has_number": any(c.isdigit() for c in password),
        "has_symbol": any(c in SYMBOLS for c in password),
        "suggestions": suggestions,
    }
