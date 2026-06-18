from django.db import migrations, models


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="DemoRequest",
            fields=[
                ("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")),
                ("name", models.CharField(max_length=120)),
                ("phone", models.CharField(max_length=20)),
                ("email", models.EmailField(blank=True, max_length=254)),
                ("course", models.CharField(max_length=120)),
                ("message", models.TextField(blank=True)),
                ("source", models.CharField(default="website", max_length=80)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
            ],
            options={
                "ordering": ["-created_at"],
                "indexes": [
                    models.Index(fields=["created_at"], name="leads_demore_created_f5f873_idx"),
                    models.Index(fields=["phone"], name="leads_demore_phone_4fc413_idx"),
                ],
            },
        ),
    ]
