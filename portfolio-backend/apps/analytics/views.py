from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticatedOrReadOnly
from rest_framework import serializers, viewsets
from django.db.models import Count
from django.utils import timezone
from datetime import timedelta
from .models import PageView, Testimonial


class TrackVisitView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        section = request.data.get('section', 'unknown')
        PageView.objects.create(
            section=section,
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', ''),
            referrer=request.data.get('referrer', ''),
        )
        return Response({'status': 'tracked'})


class StatsView(APIView):
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get(self, request):
        now = timezone.now()
        last_30_days = now - timedelta(days=30)
        total_views = PageView.objects.count()
        recent_views = PageView.objects.filter(created_at__gte=last_30_days).count()
        top_sections = (
            PageView.objects.values('section')
            .annotate(count=Count('id'))
            .order_by('-count')[:5]
        )
        return Response({
            'total_views': total_views,
            'views_last_30_days': recent_views,
            'top_sections': list(top_sections),
        })


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'


class TestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.filter(is_featured=True)
    serializer_class = TestimonialSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
