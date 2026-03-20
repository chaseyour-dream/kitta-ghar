from django.urls import path
from .views import (
    TeamListView, BranchListView, BranchDetailView, FounderView,
    AboutPageView, ServiceListView,
    WhyChooseUsListView, WhyChooseStatListView,
)
from termsapp.views import TermsListView

urlpatterns = [
    path('team/', TeamListView.as_view(), name='team'),
    path('branches/', BranchListView.as_view(), name='branches'),
    path('branches/<int:pk>/', BranchDetailView.as_view(), name='branch-detail'),
    path('founder/', FounderView.as_view(), name='founder'),
    path('terms/', TermsListView.as_view(), name='terms'),
    path('about/', AboutPageView.as_view(), name='about'),
    path('services/', ServiceListView.as_view(), name='services'),
    path('why-choose-us/', WhyChooseUsListView.as_view(), name='why-choose-us'),
    path('why-choose-stats/', WhyChooseStatListView.as_view(), name='why-choose-stats'),
]
