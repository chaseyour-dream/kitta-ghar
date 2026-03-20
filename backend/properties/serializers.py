from rest_framework import serializers
from .models import SaleProperty, RentProperty, PropertyImage

MEDIA_HOST = 'http://localhost:8000'


def abs_url(path):
    if not path:
        return None
    url = str(path)
    if url.startswith('http'):
        return url
    return f"{MEDIA_HOST}{url if url.startswith('/') else '/' + url}"


class PropertyImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    video = serializers.SerializerMethodField()

    class Meta:
        model = PropertyImage
        fields = ['id', 'image', 'video', 'order']

    def get_image(self, obj):
        return abs_url(obj.image.url) if obj.image else None

    def get_video(self, obj):
        return abs_url(obj.video.url) if obj.video else None


class SalePropertySerializer(serializers.ModelSerializer):
    extra_images = PropertyImageSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = SaleProperty
        fields = '__all__'

    def get_image(self, obj):
        return abs_url(obj.image.url) if obj.image else None


class RentPropertySerializer(serializers.ModelSerializer):
    extra_images = PropertyImageSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = RentProperty
        fields = '__all__'

    def get_image(self, obj):
        return abs_url(obj.image.url) if obj.image else None


class SalePropertySubmitSerializer(serializers.ModelSerializer):
    """Used when a user submits a property for sale — sets status=pending, auto-generates ID."""
    class Meta:
        model = SaleProperty
        exclude = ['property_id', 'is_exclusive', 'views', 'date_posted', 'status', 'submitted_by']


class RentPropertySubmitSerializer(serializers.ModelSerializer):
    """Used when a user submits a property for rent."""
    class Meta:
        model = RentProperty
        exclude = ['property_id', 'is_exclusive', 'views', 'date_posted', 'status', 'submitted_by']
