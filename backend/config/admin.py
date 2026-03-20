from django.contrib import admin
from .models import HeroImage, Enquiry, SiteConfig


@admin.register(SiteConfig)
class SiteConfigAdmin(admin.ModelAdmin):
    list_display = ['company_name', 'phone', 'email']
    fieldsets = [
        ('Branding', {'fields': ['logo', 'company_name', 'tagline']}),
        ('Contact Info', {'fields': ['phone', 'email', 'address']}),
        ('Social Media', {'fields': ['facebook_url', 'instagram_url', 'tiktok_url', 'youtube_url']}),
        ('Map', {'fields': ['google_map_url', 'google_map_embed']}),
    ]

    def has_add_permission(self, request):
        return not SiteConfig.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(HeroImage)
class HeroImageAdmin(admin.ModelAdmin):
    list_display = ['page', 'title', 'subtitle']


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone', 'email', 'property_id', 'purpose', 'created_at', 'is_read']
    list_editable = ['is_read']
    list_filter = ['purpose', 'is_read']
    readonly_fields = ['property_id', 'property_title', 'purpose', 'name', 'phone', 'email', 'message', 'created_at']
