from django.contrib import admin
from .models import Review


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['reviewer_name', 'rating', 'order', 'date_posted', 'is_active']
    list_editable = ['order', 'is_active']
    list_filter = ['rating', 'is_active']
