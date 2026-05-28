from django.db import models


class PageView(models.Model):
    section = models.CharField(max_length=100)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    referrer = models.URLField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.section} — {self.created_at}'


class Testimonial(models.Model):
    name = models.CharField(max_length=200)
    role = models.CharField(max_length=200)
    company = models.CharField(max_length=200, blank=True)
    avatar = models.ImageField(upload_to='testimonials/', null=True, blank=True)
    text = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    color = models.CharField(max_length=7, default='#00D9FF')
    is_featured = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.name} — {self.company}'
