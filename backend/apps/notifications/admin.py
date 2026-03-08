from django.contrib import admin
from .models import EmailLog

@admin.register(EmailLog)
class EmailLogAdmin(admin.ModelAdmin):
    list_display = ["subject", "email_to", "status", "sent_at"]
    list_filter = ["status", "sent_at"]
    search_fields = ["subject", "email_to", "message"]
    readonly_fields = ["subject", "message", "email_to", "status", "sent_at", "user"]
    ordering = ["-sent_at"]
