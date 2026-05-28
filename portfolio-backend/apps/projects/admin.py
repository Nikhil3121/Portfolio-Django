from django.contrib import admin
from django.utils.html import format_html
from .models import Project, ProjectScreenshot


class ProjectScreenshotInline(admin.TabularInline):
    model = ProjectScreenshot
    extra = 1
    fields = ('image', 'caption', 'order')


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'is_featured', 'is_published', 'views', 'order', 'thumbnail_preview']
    list_filter = ['category', 'is_featured', 'is_published']
    search_fields = ['title', 'description']
    list_editable = ['is_featured', 'is_published', 'order']
    prepopulated_fields = {'slug': ('title',)}
    inlines = [ProjectScreenshotInline]
    fieldsets = (
        ('Basic Info', {'fields': ('title', 'subtitle', 'slug', 'description', 'long_description')}),
        ('Categorization', {'fields': ('category', 'is_featured', 'is_published', 'order')}),
        ('Media', {'fields': ('thumbnail', 'accent_color')}),
        ('Links', {'fields': ('demo_url', 'github_url')}),
        ('Technical Details', {'fields': ('tech_stack', 'metrics', 'features')}),
    )

    def thumbnail_preview(self, obj):
        if obj.thumbnail:
            return format_html('<img src="{}" width="50" height="50" style="border-radius:4px;object-fit:cover" />', obj.thumbnail.url)
        return '—'
    thumbnail_preview.short_description = 'Thumbnail'
