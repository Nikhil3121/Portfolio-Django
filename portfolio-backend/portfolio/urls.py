from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

admin.site.site_header = 'Portfolio Admin'
admin.site.site_title = 'Portfolio Management'
admin.site.index_title = 'Welcome to Portfolio Admin'

urlpatterns = [
    path('admin/', admin.site.urls),

    # Auth
    path('api/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # API apps
    path('api/projects/', include('apps.projects.urls')),
    path('api/blogs/', include('apps.blogs.urls')),
    path('api/skills/', include('apps.skills.urls')),
    path('api/contact/', include('apps.contact.urls')),
    path('api/analytics/', include('apps.analytics.urls')),
    path('api/certificates/', include('apps.certificates.urls')),
    path('api/accounts/', include('apps.accounts.urls')),

    # API docs
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
