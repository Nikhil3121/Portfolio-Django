from django.db import models


class Skill(models.Model):
    CATEGORY_CHOICES = [
        ('frontend', 'Frontend'),
        ('backend', 'Backend'),
        ('ai_ml', 'AI/ML'),
        ('devops', 'DevOps'),
        ('database', 'Database'),
        ('mobile', 'Mobile'),
        ('other', 'Other'),
    ]

    name = models.CharField(max_length=100)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    level = models.PositiveIntegerField(help_text='Proficiency 0-100')
    color = models.CharField(max_length=7, default='#00D9FF')
    icon = models.CharField(max_length=200, blank=True, help_text='Icon URL or SVG string')
    is_primary = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['category', 'order', '-level']

    def __str__(self):
        return f'{self.name} ({self.category})'


class Experience(models.Model):
    role = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    company_url = models.URLField(blank=True)
    duration = models.CharField(max_length=100)
    type = models.CharField(max_length=50, default='Full-time')
    description = models.TextField()
    achievements = models.JSONField(default=list)
    tech = models.JSONField(default=list)
    color = models.CharField(max_length=7, default='#00D9FF')
    order = models.PositiveIntegerField(default=0)
    is_current = models.BooleanField(default=False)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.role} @ {self.company}'


class SocialLink(models.Model):
    PLATFORM_CHOICES = [
        ('github', 'GitHub'),
        ('linkedin', 'LinkedIn'),
        ('twitter', 'Twitter'),
        ('email', 'Email'),
        ('youtube', 'YouTube'),
        ('devto', 'Dev.to'),
        ('other', 'Other'),
    ]

    platform = models.CharField(max_length=20, choices=PLATFORM_CHOICES)
    url = models.URLField()
    icon = models.CharField(max_length=200, blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.platform}: {self.url}'
