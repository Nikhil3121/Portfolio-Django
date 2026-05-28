from django.conf import settings
from django.core.mail import send_mail
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

from .models import ContactMessage
from .serializers import ContactMessageSerializer


class ContactThrottle(AnonRateThrottle):
    rate = '5/min'


def _client_ip(request):
    """Honor proxy forwarding (Render/Vercel place real IP in X-Forwarded-For)."""
    fwd = request.META.get('HTTP_X_FORWARDED_FOR')
    if fwd:
        return fwd.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')


class ContactView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [ContactThrottle]

    def post(self, request):
        serializer = ContactMessageSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        message = serializer.save(ip_address=_client_ip(request))

        # Optional notification email; never fail the request because of it.
        try:
            recipient = getattr(settings, 'DEFAULT_FROM_EMAIL', None)
            if recipient:
                send_mail(
                    subject=f'Portfolio Contact: {message.subject}',
                    message=f'From: {message.name} <{message.email}>\n\n{message.message}',
                    from_email=recipient,
                    recipient_list=[recipient],
                    fail_silently=True,
                )
        except Exception:
            pass

        return Response(
            {'message': 'Message sent successfully!'},
            status=status.HTTP_201_CREATED,
        )
