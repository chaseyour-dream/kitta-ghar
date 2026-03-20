from django.urls import path
from .views import (
    SalePropertyListView, SalePropertyDetailView,
    RentPropertyListView, RentPropertyDetailView,
    SoldPropertiesListView,
    NavLocationsView, DistrictsView,
    RegisterView, LoginView,
    SubmitPropertyView, MySubmissionsView,
)

urlpatterns = [
    path('sale-properties/', SalePropertyListView.as_view(), name='sale-list'),
    path('sale-properties/<str:property_id>/', SalePropertyDetailView.as_view(), name='sale-detail'),
    path('rent-properties/', RentPropertyListView.as_view(), name='rent-list'),
    path('rent-properties/<str:property_id>/', RentPropertyDetailView.as_view(), name='rent-detail'),
    path('sold-properties/', SoldPropertiesListView.as_view(), name='sold-list'),
    path('nav-locations/', NavLocationsView.as_view(), name='nav-locations'),
    path('districts/', DistrictsView.as_view(), name='districts'),
    # Auth
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    # User submissions
    path('submit-property/', SubmitPropertyView.as_view(), name='submit-property'),
    path('my-submissions/', MySubmissionsView.as_view(), name='my-submissions'),
]
