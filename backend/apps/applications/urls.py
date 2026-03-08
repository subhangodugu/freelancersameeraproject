from django.urls import path
from .views import apply_job, get_my_applications, get_job_applicants, update_application_status

urlpatterns = [
    path("my/", get_my_applications, name="get_my_applications"),
    path("job/<int:job_id>/", get_job_applicants, name="get_job_applicants"),
    path("apply/", apply_job, name="apply_job"),
    path("<int:app_id>/status/", update_application_status, name="update_application_status"),
]
