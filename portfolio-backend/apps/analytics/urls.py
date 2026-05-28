from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TrackVisitView, StatsView, TestimonialViewSet

router = DefaultRouter()
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')

urlpatterns = [
    path('track/', TrackVisitView.as_view(), name='track-visit'),
    path('stats/', StatsView.as_view(), name='stats'),
    path('', include(router.urls)),
]
