from django.db import models


class Course(models.Model):
    title = models.CharField(max_length=140)
    slug = models.SlugField(unique=True)
    duration = models.CharField(max_length=40)
    summary = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "title"]

    def __str__(self):
        return self.title
