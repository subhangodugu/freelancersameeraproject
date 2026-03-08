from django.db import models
from apps.jobs.models import Job
from apps.users.models import User

class Application(models.Model):
    job = models.ForeignKey(
        Job,
        on_delete=models.CASCADE
    )

    freelancer = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    resume_snapshot = models.CharField(max_length=255)

    status = models.CharField(
        max_length=20,
        default="pending"
    )

    applied_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.freelancer.email} - {self.job.job_title}"
