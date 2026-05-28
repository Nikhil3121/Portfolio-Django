from django.db import models


class Project(models.Model):
    CATEGORY_CHOICES = [
        ('ai_ml', 'AI/ML'),
        ('fintech', 'FinTech'),
        ('devtools', 'Developer Tools'),
        ('ecommerce', 'E-Commerce'),
        ('web3', 'Web3'),
        ('mobile', 'Mobile'),
        ('other', 'Other'),
    ]

    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=300)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    long_description = models.TextField(blank=True)
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, default='other')
    thumbnail = models.ImageField(upload_to='projects/thumbnails/', null=True, blank=True)
    demo_url = models.URLField(blank=True)
    github_url = models.URLField(blank=True)
    tech_stack = models.JSONField(default=list)
    metrics = models.JSONField(default=list)
    features = models.JSONField(default=list)
    accent_color = models.CharField(max_length=7, default='#00D9FF')
    is_featured = models.BooleanField(default=False)
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    views = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return self.title


class ProjectScreenshot(models.Model):
    project = models.ForeignKey(Project, related_name='screenshots', on_delete=models.CASCADE)
    image = models.ImageField(upload_to='projects/screenshots/')
    caption = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.project.title} - Screenshot {self.order}'
