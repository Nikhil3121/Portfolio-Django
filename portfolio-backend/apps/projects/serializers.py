from rest_framework import serializers
from .models import Project, ProjectScreenshot


class ProjectScreenshotSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProjectScreenshot
        fields = ['id', 'image', 'caption', 'order']


class ProjectListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = [
            'id', 'title', 'subtitle', 'slug', 'description',
            'category', 'thumbnail', 'demo_url', 'github_url',
            'tech_stack', 'metrics', 'accent_color',
            'is_featured', 'views', 'created_at',
        ]


class ProjectDetailSerializer(serializers.ModelSerializer):
    screenshots = ProjectScreenshotSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = '__all__'
