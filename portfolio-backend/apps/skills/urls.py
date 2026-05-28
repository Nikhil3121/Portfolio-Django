from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import SkillViewSet, ExperienceViewSet, SocialLinkViewSet

router = DefaultRouter()
router.register(r'', SkillViewSet, basename='skill')
router.register(r'experience', ExperienceViewSet, basename='experience')
router.register(r'social', SocialLinkViewSet, basename='social')

urlpatterns = [path('', include(router.urls))]
