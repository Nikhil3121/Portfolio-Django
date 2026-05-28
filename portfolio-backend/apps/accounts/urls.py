from django.urls import path

from .views import AIView, GitHubStatsView, ResumeView

urlpatterns = [
    path('resume/', ResumeView.as_view(), name='resume'),
    path('ai/chat/', AIView.as_view(), name='ai-chat'),
    path('github/stats/', GitHubStatsView.as_view(), name='github-stats'),
]
