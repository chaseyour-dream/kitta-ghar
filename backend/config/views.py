from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics, status
from .models import HeroImage, Enquiry, SiteConfig
from .serializers import HeroImageSerializer, EnquirySerializer, SiteConfigSerializer


class SiteConfigView(APIView):
    def get(self, request):
        config = SiteConfig.get()
        return Response(SiteConfigSerializer(config, context={'request': request}).data)


class HeroImageListView(APIView):
    """Returns all hero images keyed by page slug."""
    def get(self, request):
        page = request.query_params.get('page')
        qs = HeroImage.objects.all()
        if page:
            qs = qs.filter(page=page)
        serializer = HeroImageSerializer(qs, many=True, context={'request': request})
        return Response(serializer.data)


class EnquiryCreateView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response({'success': True, 'message': 'Enquiry submitted successfully.'}, status=status.HTTP_201_CREATED)
