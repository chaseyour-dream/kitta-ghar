from rest_framework import serializers
from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    reviewer_avatar = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = '__all__'

    def get_reviewer_avatar(self, obj):
        if obj.reviewer_avatar:
            request = self.context.get('request')
            return request.build_absolute_uri(obj.reviewer_avatar.url) if request else f'http://localhost:8000{obj.reviewer_avatar.url}'
        return None
