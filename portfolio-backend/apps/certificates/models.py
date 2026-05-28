from django.db import models


class Certificate(models.Model):
    name = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)
    issue_date = models.DateField()
    expiry_date = models.DateField(null=True, blank=True)
    credential_id = models.CharField(max_length=100, blank=True)
    credential_url = models.URLField(blank=True)
    thumbnail = models.ImageField(upload_to='certificates/', null=True, blank=True)
    color = models.CharField(max_length=7, default='#00D9FF')
    icon = models.CharField(max_length=10, default='🏆')
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order', '-issue_date']

    def __str__(self):
        return f'{self.name} — {self.issuer}'
