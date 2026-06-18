from django.urls import path

from .views import health_check, site_content

urlpatterns = [
    path("health/", health_check, name="health-check"),
    path("site-content/", site_content, name="site-content"),
]
