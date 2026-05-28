from django.contrib import admin
from .models import PageView, Testimonial


@admin.register(PageView)
class PageViewAdmin(admin.ModelAdmin):
    list_display = ['section', 'ip_address', 'created_at']
    list_filter = ['section', 'created_at']
    readonly_fields = ['ip_address', 'user_agent', 'referrer', 'created_at']


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['name', 'role', 'company', 'rating', 'is_featured', 'order']
    list_editable = ['is_featured', 'order', 'rating']
