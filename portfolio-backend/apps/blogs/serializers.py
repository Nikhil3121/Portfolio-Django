from rest_framework import serializers
from .models import Blog


class BlogListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Blog
        fields = ['id', 'title', 'slug', 'excerpt', 'category', 'thumbnail', 'tags', 'read_time', 'views', 'is_featured', 'published_at']


class BlogDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Blog
        fields = '__all__'
