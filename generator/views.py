"""
Views for the KeyGuard password generator application.

All password generation is performed server-side using Python's
cryptographically secure ``secrets`` module. No passwords are stored
in a database or session.
"""

from django.http import JsonResponse
from django.shortcuts import render

from . import utils


def _render(request, template, active_page=None, status=200, **extra):
    """Render a template with the active page context for navbar highlighting."""
    context = {'active_page': active_page}
    context.update(extra)
    return render(request, template, context, status=status)


def home(request):
    """Render the home page with the password generator."""
    return _render(request, 'index.html', active_page='home')


def about(request):
    """Render the About page."""
    return _render(request, 'about.html', active_page='about')


def contact(request):
    """Render the Contact page."""
    return _render(request, 'contact.html', active_page='contact')


def privacy(request):
    """Render the Privacy Policy page."""
    return _render(request, 'privacy.html')


def terms(request):
    """Render the Terms of Service page."""
    return _render(request, 'terms.html')


def custom_404(request, exception=None):
    """Render a custom 404 page with a 404 status code."""
    return _render(request, '404.html', status=404)


def login(request):
    """Render the Login page (UI demonstration only, no authentication)."""
    return _render(request, 'login.html', active_page='login')


def signup(request):
    """Render the Signup page (UI demonstration only, no authentication)."""
    return _render(request, 'signup.html', active_page='signup')


def _parse_bool(value, default=False):
    """Safely parse a boolean query parameter."""
    if value is None:
        return default
    return str(value).lower() in ('1', 'true', 'yes', 'on')


def _parse_count(value, default=1, maximum=10):
    """Safely parse an integer count, clamped to a sensible range."""
    try:
        count = int(value)
    except (TypeError, ValueError):
        return default
    return max(1, min(maximum, count))


def audit_password_view(request):
    """
    Handle password audit requests.

    Accepts a password via GET/POST parameter ``password`` and returns
    JSON with a comprehensive security analysis (strength, entropy,
    crack time, security score, common-password detection, suggestions).
    """
    if request.method not in ('GET', 'POST'):
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    params = request.GET if request.method == 'GET' else request.POST
    password = params.get('password', '')

    result = utils.audit_password(password)
    return JsonResponse(result)


def generate_passphrase_view(request):
    """
    Handle passphrase generation requests.

    Accepts optional GET/POST parameters ``words`` (3-8) and ``separator``.
    Returns JSON containing the generated passphrase.
    """
    if request.method not in ('GET', 'POST'):
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    params = request.GET if request.method == 'GET' else request.POST
    try:
        word_count = int(params.get('words', 5))
    except (TypeError, ValueError):
        word_count = 5
    separator = params.get('separator', '-')

    passphrase = utils.generate_passphrase(word_count, separator)
    return JsonResponse({'passphrase': passphrase})


def generate_password_view(request):
    """
    Handle password generation requests.

    Accepts GET or POST parameters describing the desired password and
    returns JSON containing the generated password(s) plus metrics such
    as entropy and estimated crack time.
    """
    if request.method not in ('GET', 'POST'):
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    params = request.GET if request.method == 'GET' else request.POST

    # Parse options
    try:
        length = int(params.get('length', 16))
    except (TypeError, ValueError):
        length = 16
    length = max(8, min(64, length))

    use_upper = _parse_bool(params.get('use_upper'), True)
    use_lower = _parse_bool(params.get('use_lower'), True)
    use_numbers = _parse_bool(params.get('use_numbers'), True)
    use_symbols = _parse_bool(params.get('use_symbols'), True)
    exclude_similar = _parse_bool(params.get('exclude_similar'), False)
    exclude_ambiguous = _parse_bool(params.get('exclude_ambiguous'), False)
    count = _parse_count(params.get('count'), 1, 10)

    # If nothing is selected, force a safe default so the result is useful
    if not (use_upper or use_lower or use_numbers or use_symbols):
        use_lower = True
        use_numbers = True

    # Generate the requested number of passwords
    passwords = []
    for _ in range(count):
        passwords.append(utils.generate_password(
            length,
            use_upper=use_upper,
            use_lower=use_lower,
            use_numbers=use_numbers,
            use_symbols=use_symbols,
            exclude_similar=exclude_similar,
            exclude_ambiguous=exclude_ambiguous,
        ))

    # Compute metrics for the first password
    pool_size = utils.calculate_pool_size(
        length, use_upper, use_lower, use_numbers,
        use_symbols, exclude_similar, exclude_ambiguous,
    )
    entropy = utils.calculate_entropy(length, pool_size)
    label, level = utils.classify_strength(entropy)
    crack_time = utils.estimate_crack_time(entropy)

    return JsonResponse({
        'passwords': passwords,
        'primary': passwords[0],
        'length': length,
        'entropy': entropy,
        'strength_label': label,
        'strength_level': level,
        'crack_time': crack_time,
        'pool_size': pool_size,
    })
