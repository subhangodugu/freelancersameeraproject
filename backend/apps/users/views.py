from django.contrib.auth.hashers import make_password, check_password
from django.contrib.auth.models import User as AuthUser
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from .models import User


def get_tokens_for_user(auth_user):
    """Generate JWT tokens from the Django auth.User instance."""
    refresh = RefreshToken.for_user(auth_user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


class RegisterView(APIView):
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        name = request.data.get('name')
        role = request.data.get('role', 'freelancer')

        if not email or not password:
            return Response({"error": "Email and password are required"}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(email=email).exists():
            return Response({"error": "Email already exists"}, status=status.HTTP_400_BAD_REQUEST)

        # 1. Create custom User
        user = User.objects.create(
            name=name,
            email=email,
            password_hash=make_password(password),
            role=role
        )

        # 2. Create mirror Django auth.User for JWT validation
        auth_user, _ = AuthUser.objects.get_or_create(
            username=email,
            defaults={
                'email': email,
                'first_name': name or '',
            }
        )
        auth_user.set_password(password)
        auth_user.save()

        # Send welcome email (async-safe: errors are caught internally)
        try:
            from apps.notifications.email_service import send_welcome_email
            send_welcome_email(user)
        except Exception:
            pass  # Never crash registration because of email

        # 3. Generate JWT from auth.User so token validation works
        tokens = get_tokens_for_user(auth_user)
        return Response({
            "message": "Account created successfully",
            "tokens": tokens,
            "user": {"id": user.id, "email": user.email, "name": user.name, "role": user.role}
        }, status=status.HTTP_201_CREATED)


class LoginView(APIView):
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        # Look up custom user for password check and profile data
        user = User.objects.filter(email=email).first()
        if user and check_password(password, user.password_hash):
            # Find or create the mirror auth.User for JWT
            auth_user, created = AuthUser.objects.get_or_create(
                username=email,
                defaults={
                    'email': email,
                    'first_name': user.name or '',
                }
            )
            if created:
                auth_user.set_password(password)
                auth_user.save()

            # Generate JWT from auth.User
            tokens = get_tokens_for_user(auth_user)
            return Response({
                "message": "Login success",
                "tokens": tokens,
                "user": {
                    "id": user.id,
                    "email": user.email,
                    "name": user.name,
                    "role": user.role
                }
            }, status=status.HTTP_200_OK)

        return Response({"error": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)
