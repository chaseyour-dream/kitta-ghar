from django.contrib import admin
from .models import TeamMember, Branch, Founder, AboutPage, Service, WhyChooseUs, WhyChooseStat


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ['name', 'position', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(Branch)
class BranchAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'is_main', 'order']
    list_editable = ['order', 'is_main']


@admin.register(Founder)
class FounderAdmin(admin.ModelAdmin):
    list_display = ['name', 'title']


# TermsAndConditions removed — replaced by termsapp.TermsSection with inline points


@admin.register(AboutPage)
class AboutPageAdmin(admin.ModelAdmin):
    list_display = ['heading']


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['icon', 'title', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(WhyChooseUs)
class WhyChooseUsAdmin(admin.ModelAdmin):
    list_display = ['icon', 'title', 'order', 'is_active']
    list_editable = ['order', 'is_active']


@admin.register(WhyChooseStat)
class WhyChooseStatAdmin(admin.ModelAdmin):
    list_display = ['value', 'label', 'order', 'is_active']
    list_editable = ['order', 'is_active']
