from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import TeamMember, Branch, Founder, TermsAndConditions, AboutPage, Service, WhyChooseUs, WhyChooseStat
from .serializers import (
    TeamMemberSerializer, BranchSerializer, FounderSerializer,
    TermsSerializer, AboutPageSerializer, ServiceSerializer,
    WhyChooseUsSerializer, WhyChooseStatSerializer,
)


class TeamListView(generics.ListAPIView):
    queryset = TeamMember.objects.filter(is_active=True)
    serializer_class = TeamMemberSerializer


class BranchListView(generics.ListAPIView):
    queryset = Branch.objects.all()
    serializer_class = BranchSerializer


class BranchDetailView(generics.RetrieveAPIView):
    queryset = Branch.objects.all()
    serializer_class = BranchSerializer


class FounderView(APIView):
    def get(self, request):
        founder = Founder.objects.first()
        if not founder:
            return Response(None, status=200)
        return Response(FounderSerializer(founder, context={'request': request}).data)


class TermsView(APIView):
    def get(self, request):
        terms = TermsAndConditions.objects.first()
        if not terms:
            return Response({'content': '', 'updated_at': None})
        return Response(TermsSerializer(terms).data)


class AboutPageView(APIView):
    def get(self, request):
        about = AboutPage.objects.first()
        if not about:
            return Response(None, status=200)
        return Response(AboutPageSerializer(about, context={'request': request}).data)


class ServiceListView(generics.ListAPIView):
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer


class WhyChooseUsListView(generics.ListAPIView):
    queryset = WhyChooseUs.objects.filter(is_active=True)
    serializer_class = WhyChooseUsSerializer


class WhyChooseStatListView(generics.ListAPIView):
    queryset = WhyChooseStat.objects.filter(is_active=True)
    serializer_class = WhyChooseStatSerializer
