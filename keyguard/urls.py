"""
Root URL configuration for the KeyGuard project.
Routes all requests to the generator application.
"""
from django.urls import include, path

from generator import views

urlpatterns = [
    path('', include('generator.urls')),
]

# Custom 404 handler
handler404 = views.custom_404
