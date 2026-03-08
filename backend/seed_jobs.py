import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from apps.jobs.models import Job

def seed_jobs():
    jobs = [
        {
            "job_title": "Senior Frontend Developer",
            "job_description": "We are looking for an expert in React and CSS.",
            "location": "Remote",
            "salary_min": 80000,
            "salary_max": 120000,
            "experience_required_years": 5
        },
        {
            "job_title": "Backend Django Engineer",
            "job_description": "Help us build robust APIs using Django Rest Framework.",
            "location": "New York, NY",
            "salary_min": 90000,
            "salary_max": 140000,
            "experience_required_years": 3
        },
        {
            "job_title": "Full Stack Developer",
            "job_description": "Join our dynamic team building a freelance marketplace.",
            "location": "Hybrid - San Francisco",
            "salary_min": 100000,
            "salary_max": 160000,
            "experience_required_years": 4
        }
    ]

    for job_data in jobs:
        Job.objects.get_or_create(**job_data)
        print(f"Seeded job: {job_data['job_title']}")

if __name__ == "__main__":
    seed_jobs()
