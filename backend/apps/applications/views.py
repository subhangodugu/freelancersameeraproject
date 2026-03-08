from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import Application
from .serializers import ApplicationSerializer
from apps.jobs.models import Job
from apps.users.auth_helpers import get_custom_user

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_job_applicants(request, job_id):
    user, error = get_custom_user(request)
    if error:
        return error

    if user.role != 'recruiter':
        return Response({"error": "Only recruiters can view applicants"}, status=status.HTTP_403_FORBIDDEN)
        
    # Ensure the job exists and belongs to the requesting recruiter
    job = get_object_or_404(Job, id=job_id, recruiter=user)
    
    applications = Application.objects.filter(job=job).select_related('freelancer').order_by('-applied_at')
    
    # Manually serialize to include freelancer details
    data = []
    for app in applications:
        freelancer = app.freelancer
        data.append({
            "id": app.id,
            "status": app.status,
            "applied_at": app.applied_at,
            "resume_snapshot": app.resume_snapshot,
            "freelancer_id": freelancer.id,
            "freelancer_name": freelancer.name,
            "freelancer_email": freelancer.email,
        })
        
    return Response(data)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_my_applications(request):
    user, error = get_custom_user(request)
    if error:
        return error

    if user.role != 'freelancer':
        return Response({"error": "Only freelancers can view their applications"}, status=status.HTTP_403_FORBIDDEN)
        
    applications = Application.objects.filter(
        freelancer=user
    ).select_related('job', 'job__recruiter').order_by('-applied_at')

    data = []
    for app in applications:
        data.append({
            "id": app.id,
            "job": app.job.id,
            "job_title": app.job.job_title,
            "location": app.job.location,
            "status": app.status,
            "applied_at": app.applied_at,
            "resume_snapshot": app.resume_snapshot,
            "recruiter_id": app.job.recruiter.id if app.job.recruiter else None,
            "recruiter_name": app.job.recruiter.name if app.job.recruiter else "Recruiter",
        })
    return Response(data)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def apply_job(request):
    user, error = get_custom_user(request)
    if error:
        return error

    if user.role != 'freelancer':
        return Response({"error": "Only freelancers can apply to jobs"}, status=status.HTTP_403_FORBIDDEN)
        
    data = request.data.copy()
    job_id = data.get('job')

    # Prevent duplicate applications
    if job_id and Application.objects.filter(job_id=job_id, freelancer=user).exists():
        return Response({"error": "You have already applied to this job."}, status=status.HTTP_400_BAD_REQUEST)
    
    # Use the custom user's ID
    data['freelancer'] = user.id

    serializer = ApplicationSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Application submitted successfully", "data": serializer.data}, status=status.HTTP_201_CREATED)
    
    print("Application Errors:", serializer.errors)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_application_status(request, app_id):
    user, error = get_custom_user(request)
    if error:
        return error

    if user.role != 'recruiter':
        return Response({"error": "Only recruiters can update application status"}, status=status.HTTP_403_FORBIDDEN)
        
    application = get_object_or_404(Application, id=app_id)
    
    # Ensure the job belongs to the recruiter
    if application.job.recruiter != user:
        return Response({"error": "You can only update applications for your own jobs"}, status=status.HTTP_403_FORBIDDEN)
        
    new_status = request.data.get("status")
    if new_status not in ['accepted', 'rejected']:
        return Response({"error": "Invalid status. Must be 'accepted' or 'rejected'"}, status=status.HTTP_400_BAD_REQUEST)
        
    application.status = new_status
    application.save()
    
    return Response({"message": f"Application {new_status} successfully", "status": application.status})
