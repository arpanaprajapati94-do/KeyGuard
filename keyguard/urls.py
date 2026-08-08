"""
URL configuration for KeyGuard project.
"""

from django.contrib import admin
from django.urls import include, path

from generator import views

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", include("generator.urls")),
]

# Custom 404 handler
handler404 = views.custom_404