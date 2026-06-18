from django.db import models


class DemoRequest(models.Model):
    name = models.CharField(max_length=120)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    course = models.CharField(max_length=120)
    message = models.TextField(blank=True)
    source = models.CharField(max_length=80, default="website")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [models.Index(fields=["created_at"]), models.Index(fields=["phone"])]

    def __str__(self):
        return f"{self.name} - {self.course}"
