from rest_framework import generics
from .models import TermsSection
from .serializers import TermsSectionSerializer


class TermsListView(generics.ListAPIView):
    queryset = TermsSection.objects.prefetch_related('points').all()
    serializer_class = TermsSectionSerializer
