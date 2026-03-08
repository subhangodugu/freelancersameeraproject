from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
import json


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
        self.room_group_name = f"chat_{self.room_name}"

        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        await self.accept()

    async def disconnect(self, close_code):
        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        """Receive message from WebSocket, broadcast to room group."""
        data = json.loads(text_data)
        message = data.get("message", "")
        sender_name = data.get("sender_name", "Anonymous")
        sender_id = data.get("sender_id")
        receiver_id = data.get("receiver_id")

        # Save message to database (async-safe)
        if sender_id and receiver_id:
            await self.save_message(sender_id, receiver_id, message, self.room_name)

        # Broadcast to room group
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "chat_message",
                "message": message,
                "sender_name": sender_name,
                "sender_id": sender_id,
            }
        )

    async def chat_message(self, event):
        """Send message directly back out to the WebSocket."""
        await self.send(text_data=json.dumps({
            "message": event["message"],
            "sender_name": event["sender_name"],
            "sender_id": event["sender_id"],
        }))

    @database_sync_to_async
    def save_message(self, sender_id, receiver_id, content, room):
        from apps.users.models import User
        from .models import Message
        try:
            sender = User.objects.get(id=sender_id)
            receiver = User.objects.get(id=receiver_id)
            Message.objects.create(
                sender=sender,
                receiver=receiver,
                content=content,
                room=room
            )
        except User.DoesNotExist:
            pass
