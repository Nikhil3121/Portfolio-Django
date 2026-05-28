from django.db import models
from django.contrib.auth.models import User


class Blog(models.Model):
    CATEGORY_CHOICES = [
        ('ai_ml', 'AI/ML'),
        ('frontend', 'Frontend'),
        ('backend', 'Backend'),
        ('devops', 'DevOps'),
        ('career', 'Career'),
        ('tutorial', 'Tutorial'),
        ('other', 'Other'),
    ]

    title = models.CharField(max_length=300)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField(max_length=500)
    content = models.TextField()
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='other')
    thumbnail = models.ImageField(upload_to='blogs/thumbnails/', null=True, blank=True)
    tags = models.JSONField(default=list)
    author = models.ForeignKey(User, on_delete=models.CASCADE, null=True)
    read_time = models.PositiveIntegerField(default=5, help_text='In minutes')
    views = models.PositiveIntegerField(default=0)
    is_published = models.BooleanField(default=True)
    is_featured = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return self.title
