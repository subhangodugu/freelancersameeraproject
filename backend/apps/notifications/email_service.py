from django.core.mail import send_mail
from django.conf import settings
from .models import EmailLog


def send_system_email(subject, message, email_to, user=None):
    """
    Send an email and log it to the EmailLog table.
    If sending fails, logs the error status instead of crashing.
    """
    status = "sent"
    try:
        send_mail(
            subject=subject,
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[email_to],
            fail_silently=False,
        )
    except Exception as e:
        status = "failed"
        print(f"[EMAIL ERROR] Failed to send email to {email_to}: {e}")

    # Always log the attempt, even if it failed
    EmailLog.objects.create(
        user=user,
        subject=subject,
        message=message,
        email_to=email_to,
        status=status,
    )


def send_welcome_email(user):
    """Triggered after a new user registers."""
    subject = "Welcome to FreelanceHub! 🎉"
    message = f"""
Hi {user.name},

Welcome to FreelanceHub — your new home for finding and posting freelance work!

Your account has been created successfully.

👤 Role: {user.role.capitalize()}
📧 Email: {user.email}

{"🚀 Great news! You can start browsing open jobs and applying right away:" if user.role == "freelancer" else "📋 Your recruiter dashboard is ready. Start posting jobs and find top talent:"}
{"http://localhost:5173/freelancer/jobs" if user.role == "freelancer" else "http://localhost:5173/recruiter/post-job"}

Welcome aboard,
The FreelanceHub Team
"""
    send_system_email(subject, message.strip(), user.email, user=user)


def send_job_posted_email(job, recruiter):
    """Triggered after a recruiter posts a new job. Emailed to all freelancers."""
    from apps.users.models import User
    freelancers = User.objects.filter(role="freelancer")

    subject = f"🆕 New Job Posted: {job.job_title}"
    for freelancer in freelancers:
        message = f"""
Hi {freelancer.name},

A new job opportunity has been posted on FreelanceHub!

📌 Job Title: {job.job_title}
📍 Location: {job.location}
💼 Description: {job.job_description or "See details on the platform."}
{"💰 Salary: $" + str(job.salary_min) + " – $" + str(job.salary_max) if job.salary_min else ""}

👉 View and apply here:
http://localhost:5173/freelancer/jobs

Good luck,
The FreelanceHub Team
"""
        send_system_email(subject, message.strip(), freelancer.email, user=freelancer)
