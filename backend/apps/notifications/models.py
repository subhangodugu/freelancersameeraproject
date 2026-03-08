from django.db import models
from apps.users.models import User

class EmailLog(models.Model):
    STATUS_CHOICES = [
        ("sent", "Sent"),
        ("failed", "Failed"),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="email_logs"
    )

    subject = models.CharField(max_length=255)
    message = models.TextField()
    email_to = models.EmailField()
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default="sent")
    sent_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-sent_at"]

    def __str__(self):
        return f"[{self.status}] {self.subject} → {self.email_to}"
