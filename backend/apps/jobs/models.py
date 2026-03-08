from django.db import models
from apps.users.models import User

class Job(models.Model):
    # The recruiter who posted the job
    recruiter = models.ForeignKey(User, on_delete=models.CASCADE, null=True, blank=True, related_name="jobs")

    job_title = models.CharField(max_length=255)
    job_description = models.TextField(null=True, blank=True)

    location = models.CharField(max_length=200)

    salary_min = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True
    )

    salary_max = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        null=True,
        blank=True
    )

    experience_required_years = models.IntegerField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.job_title
