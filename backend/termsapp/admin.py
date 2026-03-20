from django.contrib import admin
from .models import TermsSection, TermsPoint


class TermsPointInline(admin.TabularInline):
    model = TermsPoint
    extra = 1
    fields = ['heading', 'body', 'order']


@admin.register(TermsSection)
class TermsSectionAdmin(admin.ModelAdmin):
    list_display = ['category', 'title', 'order']
    list_editable = ['order']
    inlines = [TermsPointInline]
