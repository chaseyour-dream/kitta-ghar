from rest_framework import serializers
from .models import TermsSection, TermsPoint


class TermsPointSerializer(serializers.ModelSerializer):
    class Meta:
        model = TermsPoint
        fields = ['id', 'heading', 'body', 'order']


class TermsSectionSerializer(serializers.ModelSerializer):
    points = TermsPointSerializer(many=True, read_only=True)

    class Meta:
        model = TermsSection
        fields = ['id', 'category', 'title', 'subtitle', 'order', 'points']
