from django.contrib import admin
from .models import Certificate


@admin.register(Certificate)
class CertificateAdmin(admin.ModelAdmin):
    list_display = ['name', 'issuer', 'issue_date', 'is_active', 'order']
    list_filter = ['issuer', 'is_active']
    list_editable = ['is_active', 'order']
