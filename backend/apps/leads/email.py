import logging

from django.conf import settings
from django.core.mail import send_mail

logger = logging.getLogger(__name__)


def send_demo_request_email(lead):
    if not settings.LEAD_NOTIFICATION_EMAIL:
        return False

    subject = f"New course enquiry: {lead.name}"
    message = "\n".join(
        [
            "New HireOrbit website enquiry received.",
            "",
            f"Name: {lead.name}",
            f"Phone: {lead.phone}",
            f"Email: {lead.email or 'Not provided'}",
            f"Course: {lead.course}",
            f"Enquiry: {lead.message or 'Not provided'}",
            f"Source: {lead.source}",
            f"Submitted at: {lead.created_at:%d %b %Y, %I:%M %p}",
        ]
    )

    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.LEAD_NOTIFICATION_EMAIL],
            fail_silently=False,
        )
        return True
    except Exception:
        logger.exception("Failed to send contact request email for lead id=%s", lead.id)
        return False
