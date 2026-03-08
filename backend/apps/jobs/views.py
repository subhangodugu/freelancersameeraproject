from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Count
from .models import Job
from .serializers import JobSerializer
from apps.users.auth_helpers import get_custom_user

@api_view(["GET"])
def get_jobs(request):
    jobs = Job.objects.all().order_by('-created_at')
    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_my_jobs(request):
    user, error = get_custom_user(request)
    if error:
        return error

    if user.role != 'recruiter':
        return Response({"error": "Only recruiters can view their posted jobs"}, status=status.HTTP_403_FORBIDDEN)
        
    jobs = Job.objects.filter(recruiter=user).annotate(applicant_count=Count('application')).order_by('-created_at')
    serializer = JobSerializer(jobs, many=True)
    return Response(serializer.data)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_job(request):
    user, error = get_custom_user(request)
    if error:
        return error

    if user.role != 'recruiter':
        return Response({"error": "Only recruiters can post jobs"}, status=status.HTTP_403_FORBIDDEN)
        
    data = request.data.copy()
    
    # Automatically assign the logged-in recruiter
    data['recruiter'] = user.id
    
    # Handle empty string values for decimal/integer fields
    for field in ['salary_min', 'salary_max', 'experience_required_years']:
        if data.get(field) == "":
            data[field] = None

    serializer = JobSerializer(data=data)
    if serializer.is_valid():
        job = serializer.save()

        # Notify all freelancers about the new job posting
        try:
            from apps.notifications.email_service import send_job_posted_email
            send_job_posted_email(job, user)
        except Exception:
            pass  # Never block job creation because of email

        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
    print("Job creation errors:", serializer.errors)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
