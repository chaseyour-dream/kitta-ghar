from rest_framework import serializers
from .models import TeamMember, Branch, Founder, TermsAndConditions, AboutPage, Service, WhyChooseUs, WhyChooseStat


class TeamMemberSerializer(serializers.ModelSerializer):
    photo = serializers.SerializerMethodField()

    class Meta:
        model = TeamMember
        fields = ['id', 'name', 'position', 'photo', 'bio', 'facebook', 'instagram', 'tiktok', 'youtube', 'order']

    def get_photo(self, obj):
        if obj.photo:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.photo.url) if request else f'http://localhost:8000{obj.photo.url}'
        return None


class BranchSerializer(serializers.ModelSerializer):
    class Meta:
        model = Branch
        fields = '__all__'


class FounderSerializer(serializers.ModelSerializer):
    photo = serializers.SerializerMethodField()

    class Meta:
        model = Founder
        fields = ['id', 'name', 'title', 'photo', 'message', 'facebook', 'instagram', 'linkedin']

    def get_photo(self, obj):
        if obj.photo:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.photo.url) if request else f'http://localhost:8000{obj.photo.url}'
        return None


class TermsSerializer(serializers.ModelSerializer):
    class Meta:
        model = TermsAndConditions
        fields = ['content', 'updated_at']


class AboutPageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = AboutPage
        fields = ['id', 'heading', 'description', 'image']

    def get_image(self, obj):
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else f'http://localhost:8000{obj.image.url}'
        return None


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'title', 'description', 'icon', 'order']


class WhyChooseUsSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhyChooseUs
        fields = ['id', 'icon', 'title', 'description', 'order']


class WhyChooseStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhyChooseStat
        fields = ['id', 'value', 'label', 'order']
