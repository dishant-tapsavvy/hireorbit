from rest_framework.decorators import api_view
from rest_framework.response import Response

from .site_content import SITE_CONTENT


@api_view(["GET"])
def health_check(request):
    return Response({"status": "ok", "service": "hireorbit-api"})


@api_view(["GET"])
def site_content(request):
    return Response(SITE_CONTENT)
