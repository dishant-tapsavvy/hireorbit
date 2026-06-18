from rest_framework import status
from rest_framework.decorators import api_view, throttle_classes
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle

from .email import send_demo_request_email
from .serializers import DemoRequestSerializer


class DemoRequestThrottle(ScopedRateThrottle):
    scope = "contact_requests"


@api_view(["POST"])
@throttle_classes([DemoRequestThrottle])
def create_demo_request(request):
    serializer = DemoRequestSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    lead = serializer.save()
    email_sent = send_demo_request_email(lead)
    return Response(
        {
            "message": "Enquiry received. Our counsellor will contact you shortly.",
            "id": lead.id,
            "email_sent": email_sent,
        },
        status=status.HTTP_201_CREATED,
    )
