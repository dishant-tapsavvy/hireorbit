import re
from datetime import timedelta

from django.utils import timezone
from rest_framework import serializers

from .models import DemoRequest


class DemoRequestSerializer(serializers.ModelSerializer):
    website = serializers.CharField(allow_blank=True, required=False, write_only=True)

    class Meta:
        model = DemoRequest
        fields = ["id", "name", "phone", "email", "course", "message", "source", "created_at", "website"]
        read_only_fields = ["id", "source", "created_at"]
        extra_kwargs = {
            "name": {"required": True, "allow_blank": False},
            "phone": {"required": True, "allow_blank": False},
            "course": {"required": True, "allow_blank": False},
            "message": {"required": True, "allow_blank": False},
            "email": {"required": False, "allow_blank": True},
        }

    allowed_courses = {
        "Full Stack Development",
        "Java Full Stack Development",
        "Python Development",
        "DevOps Engineering",
        "Data Science & AI / ML",
    }

    spam_patterns = [
        re.compile(pattern, re.IGNORECASE)
        for pattern in [
            r"https?://",
            r"<\s*script",
            r"</?\w+[^>]*>",
            r"\bcasino\b",
            r"\bcrypto\b",
            r"\bviagra\b",
            r"\bloans?\b",
        ]
    ]

    def validate_name(self, value):
        cleaned = value.strip()
        if len(cleaned) < 2:
            raise serializers.ValidationError("Name must be at least 2 characters.")
        if len(cleaned) > 80:
            raise serializers.ValidationError("Name must be 80 characters or fewer.")
        if not re.fullmatch(r"[A-Za-z][A-Za-z .'-]*", cleaned):
            raise serializers.ValidationError("Name can contain only letters, spaces, dots, hyphens, and apostrophes.")
        return cleaned

    def validate_phone(self, value):
        cleaned = re.sub(r"[\s()-]", "", value.strip())
        if cleaned.startswith("+91"):
            cleaned = cleaned[3:]
        if not cleaned.isdigit() or len(cleaned) != 10:
            raise serializers.ValidationError("Enter a valid phone number.")
        return cleaned

    def validate_email(self, value):
        cleaned = value.strip().lower()
        if len(cleaned) > 254:
            raise serializers.ValidationError("Email is too long.")
        return cleaned

    def validate_course(self, value):
        cleaned = value.strip()
        if cleaned not in self.allowed_courses:
            raise serializers.ValidationError("Select a valid course.")
        return cleaned

    def validate_message(self, value):
        cleaned = value.strip()
        if len(cleaned) < 10:
            raise serializers.ValidationError("Enquiry must be at least 10 characters.")
        if len(cleaned) > 1000:
            raise serializers.ValidationError("Enquiry must be 1000 characters or fewer.")
        if any(pattern.search(cleaned) for pattern in self.spam_patterns):
            raise serializers.ValidationError("Links, HTML, and spam-like content are not allowed.")
        return cleaned

    def validate_website(self, value):
        if value.strip():
            raise serializers.ValidationError("Invalid submission.")
        return ""

    def validate(self, attrs):
        phone = attrs.get("phone")
        email = attrs.get("email", "")
        recent_since = timezone.now() - timedelta(minutes=10)
        duplicate_query = DemoRequest.objects.filter(phone=phone, created_at__gte=recent_since)
        if email:
            duplicate_query = duplicate_query | DemoRequest.objects.filter(email=email, created_at__gte=recent_since)
        if duplicate_query.exists():
            raise serializers.ValidationError("Please wait before submitting another enquiry.")
        return attrs

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)
