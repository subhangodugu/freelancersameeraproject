from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Message
from .serializers import MessageSerializer

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_chat_history(request, room_name):
    """Return all messages for a given chat room, ordered by creation time."""
    messages = Message.objects.filter(room=room_name).order_by('created_at')
    serializer = MessageSerializer(messages, many=True)
    return Response(serializer.data)
