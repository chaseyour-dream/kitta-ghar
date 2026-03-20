from django.urls import path
from .views import TermsListView

urlpatterns = [
    path('terms/', TermsListView.as_view(), name='terms'),
]
