"""
Rate limiting middleware for KeyGuard.

Uses an in-memory store to limit requests per IP address.
Suitable for single-process deployments.
"""

import time
from collections import defaultdict

from django.http import HttpResponse
from django.utils.deprecation import MiddlewareMixin


class RateLimitMiddleware(MiddlewareMixin):
    """
    Simple in-memory rate limiter.

    Limits:
    - 20 requests per minute for API endpoints
    - 100 requests per minute for page views
    """

    async_mode = False

    def __init__(self, get_response=None):
        self.get_response = get_response
        self.api_requests = defaultdict(list)
        self.page_requests = defaultdict(list)
        self.api_limit = 20
        self.page_limit = 100
        self.window = 60  # seconds

    def _is_limited(self, requests_dict, ip, limit):
        """Check and clean old requests, return True if rate limited."""
        now = time.time()
        requests_dict[ip] = [
            ts for ts in requests_dict[ip] if now - ts < self.window
        ]
        if len(requests_dict[ip]) >= limit:
            return True
        requests_dict[ip].append(now)
        return False

    def process_request(self, request):
        ip = request.META.get('REMOTE_ADDR', '')
        path = request.path

        # API endpoints
        if path.startswith('/generate/') or path.startswith('/audit/') or path.startswith('/passphrase/'):
            if self._is_limited(self.api_requests, ip, self.api_limit):
                return HttpResponse(
                    'Too many requests. Please wait a minute before trying again.',
                    status=429
                )

        # Page views
        elif path == '/' or path.startswith('/about') or path.startswith('/contact') or \
             path.startswith('/privacy') or path.startswith('/terms') or \
             path.startswith('/login') or path.startswith('/signup') or \
             path.startswith('/how-it-works'):
            if self._is_limited(self.page_requests, ip, self.page_limit):
                return HttpResponse(
                    'Too many requests. Please wait a minute before trying again.',
                    status=429
                )

        return None
