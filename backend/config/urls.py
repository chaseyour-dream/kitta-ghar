from django.urls import path
from .views import HeroImageListView, EnquiryCreateView, SiteConfigView

urlpatterns = [
    path('site-config/', SiteConfigView.as_view(), name='site-config'),
    path('heroes/', HeroImageListView.as_view(), name='heroes'),
    path('enquiries/', EnquiryCreateView.as_view(), name='enquiry-create'),
]
