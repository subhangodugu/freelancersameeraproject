from rest_framework import serializers
from .models import Job

class JobSerializer(serializers.ModelSerializer):
    applicant_count = serializers.IntegerField(read_only=True, required=False, default=0)
    
    class Meta:
        model = Job
        fields = "__all__"
