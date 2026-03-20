from rest_framework import serializers
from .models import HeroImage, Enquiry, SiteConfig


class SiteConfigSerializer(serializers.ModelSerializer):
    logo = serializers.SerializerMethodField()

    class Meta:
        model = SiteConfig
        fields = ['company_name', 'tagline', 'phone', 'email', 'address',
                  'facebook_url', 'instagram_url', 'tiktok_url', 'youtube_url',
                  'google_map_url', 'google_map_embed', 'logo']

    def get_logo(self, obj):
        if obj.logo:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.logo.url) if request else f'http://localhost:8000{obj.logo.url}'
        return None


class HeroImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = HeroImage
        fields = '__all__'

    def get_image(self, obj):
        if obj.image:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.image.url) if request else f'http://localhost:8000{obj.image.url}'
        return None


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = ['property_id', 'property_title', 'purpose', 'name', 'phone', 'email', 'message']
