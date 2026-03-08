from django.urls import path
from .views import get_jobs, get_my_jobs, create_job

urlpatterns = [
    path('', get_jobs, name='get_jobs'),
    path('my/', get_my_jobs, name='get_my_jobs'),
    path('create/', create_job, name='create_job'),
]
