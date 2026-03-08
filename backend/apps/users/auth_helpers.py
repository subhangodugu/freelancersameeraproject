"""
Helper to bridge JWT's auth.User → custom apps.users.User.

Since AUTH_USER_MODEL is not set to the custom User model,
request.user from JWT auth resolves to django.contrib.auth.User.
This helper looks up the corresponding custom User by email.
"""
from rest_framework.response import Response
from rest_framework import status


def get_custom_user(request):
    """
    Given a DRF request with JWT-authenticated auth.User,
    resolve the corresponding apps.users.User instance.
    Returns (user, None) on success, or (None, Response) on failure.
    """
    from apps.users.models import User

    auth_user = request.user  # This is django.contrib.auth.User from JWT
    try:
        custom_user = User.objects.get(email=auth_user.email)
        return custom_user, None
    except User.DoesNotExist:
        return None, Response(
            {"error": "User profile not found. Please re-register."},
            status=status.HTTP_404_NOT_FOUND
        )
