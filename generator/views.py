"""
Views for the KeyGuard password generator application.

All password generation is performed server-side using Python's
cryptographically secure ``secrets`` module. No passwords are stored
in a database or session.
"""

from django.http import JsonResponse, HttpResponse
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


def how_it_works(request):
    """Render the How It Works / Security page."""
    return _render(request, 'how-it-works.html', active_page='how_it_works')


def robots_txt(request):
    """Serve robots.txt."""
    return HttpResponse(
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /admin/\n"
        "Sitemap: https://keyguard.app/sitemap.xml\n",
        content_type="text/plain"
    )


def sitemap_xml(request):
    """Serve sitemap.xml."""
    return HttpResponse(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        '  <url><loc>https://keyguard.app/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>\n'
        '  <url><loc>https://keyguard.app/about/</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n'
        '  <url><loc>https://keyguard.app/how-it-works/</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>\n'
        '  <url><loc>https://keyguard.app/contact/</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>\n'
        '  <url><loc>https://keyguard.app/privacy/</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>\n'
        '  <url><loc>https://keyguard.app/terms/</loc><changefreq>monthly</changefreq><priority>0.5</priority></url>\n'
        '</urlset>',
        content_type="application/xml"
    )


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

    Accepts a password via POST parameter ``password`` and returns
    JSON with a comprehensive security analysis (strength, entropy,
    crack time, security score, common-password detection, suggestions).
    """
    if request.method != 'POST':
        return JsonResponse({'error': 'Method not allowed'}, status=405)

    password = request.POST.get('password', '')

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


def _calculate_security_score(password, entropy):
    """Calculate a 0-100 security score for a password."""
    if not password:
        return 0
    score = 0
    length = len(password)
    score += min(30, length * 2)
    if any(c.isupper() for c in password):
        score += 10
    if any(c.islower() for c in password):
        score += 10
    if any(c.isdigit() for c in password):
        score += 10
    if any(c in utils.SYMBOLS for c in password):
        score += 15
    score += min(15, int(entropy) // 6)
    if len(set(password)) < 0.6 * length and length >= 8:
        score -= 10
    return max(0, min(100, score))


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
    score = _calculate_security_score(passwords[0], entropy)

    return JsonResponse({
        'passwords': passwords,
        'primary': passwords[0],
        'length': length,
        'entropy': entropy,
        'strength_label': label,
        'strength_level': level,
        'crack_time': crack_time,
        'pool_size': pool_size,
        'score': score,
    })
