from django.contrib import admin
from django.utils.html import format_html
from .models import SaleProperty, RentProperty, PropertyImage


class PropertyImageInline(admin.TabularInline):
    model = PropertyImage
    extra = 1
    max_num = 6
    fields = ['image', 'video', 'order', 'image_preview']
    readonly_fields = ['image_preview']

    def image_preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:60px;border-radius:4px;" />', obj.image.url)
        if obj.video:
            return format_html('<video src="{}" style="height:60px;border-radius:4px;" controls />', obj.video.url)
        return '-'
    image_preview.short_description = 'Preview'


class PropertyAdminBase(admin.ModelAdmin):
    list_display = ['property_id', 'title', 'property_type', 'district', 'area', 'price', 'status', 'is_sold', 'is_exclusive', 'date_posted', 'views']
    list_filter = ['status', 'is_sold', 'property_type', 'district', 'is_exclusive', 'negotiable']
    search_fields = ['property_id', 'title', 'area', 'city']
    list_editable = ['is_exclusive', 'status', 'is_sold']
    readonly_fields = ['views', 'date_posted', 'submitted_by']
    inlines = [PropertyImageInline]

    fieldsets = (
        ('Basic Info', {
            'fields': ('property_id', 'title', 'property_type', 'image', 'is_exclusive', 'is_sold', 'status', 'submitted_by')
        }),
        ('Location', {
            'fields': ('district', 'city', 'area', 'municipality', 'ward_no', 'ring_road')
        }),
        ('Pricing', {
            'fields': ('price', 'negotiable')
        }),
        ('Property Details', {
            'fields': ('property_area', 'property_face', 'road_type', 'road_access', 'description')
        }),
        ('Facilities', {
            'classes': ('collapse',),
            'fields': (
                'landmark', 'hospital', 'airport', 'pharmacy', 'bhatbhateni',
                'school', 'college', 'gym', 'public_transport', 'police_station',
                'pashupatinath', 'boudhanath', 'atm', 'hotel', 'restaurant',
                'banquet', 'ward_office'
            )
        }),
        ('Stats', {
            'fields': ('views', 'date_posted')
        }),
    )


@admin.register(SaleProperty)
class SalePropertyAdmin(PropertyAdminBase):
    fieldsets = PropertyAdminBase.fieldsets + (
        ('Loan', {'fields': ('home_loan_available',)}),
    )


@admin.register(RentProperty)
class RentPropertyAdmin(PropertyAdminBase):
    fieldsets = PropertyAdminBase.fieldsets + (
        ('Rent Info', {'fields': ('rent_per_month',)}),
    )

# PropertyImage is managed as an inline inside Sale/Rent property pages — not shown separately
