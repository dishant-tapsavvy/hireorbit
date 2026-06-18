from django.urls import path

from .views import create_demo_request

urlpatterns = [
    path("contact-requests/", create_demo_request, name="create-contact-request"),
]
