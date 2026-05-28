from django.contrib import admin
from .models import Skill, Experience, SocialLink


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'level', 'is_primary', 'order']
    list_filter = ['category', 'is_primary']
    list_editable = ['level', 'is_primary', 'order']
    ordering = ['category', 'order']


@admin.register(Experience)
class ExperienceAdmin(admin.ModelAdmin):
    list_display = ['role', 'company', 'duration', 'is_current', 'order']
    list_editable = ['is_current', 'order']


@admin.register(SocialLink)
class SocialLinkAdmin(admin.ModelAdmin):
    list_display = ['platform', 'url', 'is_active', 'order']
    list_editable = ['is_active', 'order']
