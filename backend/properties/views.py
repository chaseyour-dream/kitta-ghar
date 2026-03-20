import uuid
from django.db.models import Q
from rest_framework import generics, filters, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.parsers import MultiPartParser, FormParser
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken

from .models import SaleProperty, RentProperty, PropertyImage
from .serializers import (
    SalePropertySerializer, RentPropertySerializer,
    SalePropertySubmitSerializer, RentPropertySubmitSerializer,
)


# ── Auth ──────────────────────────────────────────────────────────────────────

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        name = request.data.get('name', '').strip()
        email = request.data.get('email', '').strip()
        password = request.data.get('password', '')
        if not email or not password:
            return Response({'error': 'Email and password required.'}, status=400)
        if User.objects.filter(username=email).exists():
            return Response({'error': 'An account with this email already exists.'}, status=400)
        first, *last = name.split(' ') if name else ['', '']
        user = User.objects.create_user(username=email, email=email, password=password,
                                        first_name=first, last_name=' '.join(last))
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {'id': user.id, 'name': user.get_full_name() or email, 'email': email},
        }, status=201)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email', '').strip()
        password = request.data.get('password', '')
        user = authenticate(username=email, password=password)
        if not user:
            return Response({'error': 'Invalid email or password.'}, status=400)
        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {'id': user.id, 'name': user.get_full_name() or email, 'email': email},
        })


# ── Property lists / detail ───────────────────────────────────────────────────

def location_filter(qs, area):
    """Filter by area, city, or district — all case-insensitive."""
    return qs.filter(
        Q(area__icontains=area) | Q(city__icontains=area) | Q(district__icontains=area)
    )


class SalePropertyListView(generics.ListAPIView):
    serializer_class = SalePropertySerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['property_type', 'district', 'area', 'city', 'title']

    def get_queryset(self):
        qs = SaleProperty.objects.filter(status='approved', is_sold=False)
        pt = self.request.query_params.get('type')
        district = self.request.query_params.get('district')
        area = self.request.query_params.get('area')
        exclusive = self.request.query_params.get('exclusive')
        if pt:
            qs = qs.filter(property_type=pt)
        if district:
            qs = qs.filter(district=district)
        if area:
            qs = location_filter(qs, area)
        if exclusive == 'true':
            qs = qs.filter(is_exclusive=True)
        return qs


class SalePropertyDetailView(generics.RetrieveAPIView):
    queryset = SaleProperty.objects.filter(status='approved', is_sold=False)
    serializer_class = SalePropertySerializer
    lookup_field = 'property_id'

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views += 1
        instance.save()
        return super().retrieve(request, *args, **kwargs)


class RentPropertyListView(generics.ListAPIView):
    serializer_class = RentPropertySerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['property_type', 'district', 'area', 'city', 'title']

    def get_queryset(self):
        qs = RentProperty.objects.filter(status='approved', is_sold=False)
        pt = self.request.query_params.get('type')
        district = self.request.query_params.get('district')
        area = self.request.query_params.get('area')
        exclusive = self.request.query_params.get('exclusive')
        if pt:
            qs = qs.filter(property_type=pt)
        if district:
            qs = qs.filter(district=district)
        if area:
            qs = location_filter(qs, area)
        if exclusive == 'true':
            qs = qs.filter(is_exclusive=True)
        return qs


class RentPropertyDetailView(generics.RetrieveAPIView):
    queryset = RentProperty.objects.filter(status='approved', is_sold=False)
    serializer_class = RentPropertySerializer
    lookup_field = 'property_id'

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        instance.views += 1
        instance.save()
        return super().retrieve(request, *args, **kwargs)


# ── User property submission ──────────────────────────────────────────────────

def generate_property_id(prefix='LP'):
    return f"{prefix}-{uuid.uuid4().hex[:6].upper()}"


class SubmitPropertyView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        purpose = request.data.get('purpose', 'sale')
        is_rent = purpose == 'rent'

        SerializerClass = RentPropertySubmitSerializer if is_rent else SalePropertySubmitSerializer
        Model = RentProperty if is_rent else SaleProperty

        serializer = SerializerClass(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=400)

        pid = generate_property_id('LP')
        while Model.objects.filter(property_id=pid).exists():
            pid = generate_property_id('LP')

        prop = serializer.save(
            property_id=pid,
            status='pending',
            submitted_by=request.user,
        )

        images = request.FILES.getlist('extra_images')
        for i, img in enumerate(images[:5]):
            if is_rent:
                PropertyImage.objects.create(rent_property=prop, image=img, order=i)
            else:
                PropertyImage.objects.create(sale_property=prop, image=img, order=i)

        video = request.FILES.get('video')
        if video:
            order = len(images[:5])
            if is_rent:
                PropertyImage.objects.create(rent_property=prop, video=video, order=order)
            else:
                PropertyImage.objects.create(sale_property=prop, video=video, order=order)

        return Response({'success': True, 'property_id': pid}, status=201)


class MySubmissionsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        sale = SaleProperty.objects.filter(submitted_by=request.user).values(
            'property_id', 'title', 'status', 'date_posted', 'property_type'
        )
        rent = RentProperty.objects.filter(submitted_by=request.user).values(
            'property_id', 'title', 'status', 'date_posted', 'property_type'
        )
        return Response({'sale': list(sale), 'rent': list(rent)})


# ── Sold properties ───────────────────────────────────────────────────────────

class SoldPropertiesListView(generics.ListAPIView):
    serializer_class = SalePropertySerializer  # reuse — both have same base fields

    def list(self, request, *args, **kwargs):
        sale_qs = SaleProperty.objects.filter(status='approved', is_sold=True)
        rent_qs = RentProperty.objects.filter(status='approved', is_sold=True)

        sale_data = SalePropertySerializer(sale_qs, many=True).data
        rent_data = RentPropertySerializer(rent_qs, many=True).data

        # Tag each item with its original purpose
        for item in sale_data:
            item['purpose'] = 'sale'
        for item in rent_data:
            item['purpose'] = 'rent'

        combined = sorted(
            list(sale_data) + list(rent_data),
            key=lambda x: x.get('date_posted', ''),
            reverse=True,
        )
        return Response(combined)


# ── Nav helpers ───────────────────────────────────────────────────────────────

class NavLocationsView(APIView):
    def get(self, request):
        purpose = request.query_params.get('purpose', 'sale')
        Model = SaleProperty if purpose == 'sale' else RentProperty
        result = {}
        for pt, _ in [
            ('House', 'House'), ('Land', 'Land'), ('Flat', 'Flat'),
            ('Apartment', 'Apartment'), ('Commercial Property', 'Commercial Property'),
            ('Residential Property', 'Residential Property'),
        ]:
            locations = list(
                Model.objects.filter(property_type=pt, status='approved')
                .values_list('area', flat=True).distinct()
            )
            if locations:
                result[pt] = locations
        return Response(result)


class DistrictsView(APIView):
    def get(self, request):
        sale = set(SaleProperty.objects.filter(status='approved').values_list('district', flat=True).distinct())
        rent = set(RentProperty.objects.filter(status='approved').values_list('district', flat=True).distinct())
        return Response(sorted(sale | rent))
