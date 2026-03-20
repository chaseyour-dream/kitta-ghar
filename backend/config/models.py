from django.db import models

NAV_LINK_CHOICES = [
    ('home', 'Home Hero'),
    ('sale', 'Buy / For Sale'),
    ('rent', 'Rent / For Rent'),
    ('contact', 'Contact'),
]


class SiteConfig(models.Model):
    """Global site configuration — logo, contact info, social links."""
    logo = models.ImageField(upload_to='site/', blank=True, null=True, help_text='Site logo (navbar & footer)')
    company_name = models.CharField(max_length=100, default='Lalpurja Nepal')
    tagline = models.CharField(max_length=200, blank=True, default='Your trusted real estate partner across all 77 districts of Nepal.')
    phone = models.CharField(max_length=30, blank=True, default='+977 985-1342035')
    email = models.EmailField(blank=True, default='lalpurjanp@gmail.com')
    address = models.CharField(max_length=255, blank=True, default='Sorakhutte, Kathmandu, Nepal')
    facebook_url = models.URLField(blank=True)
    instagram_url = models.URLField(blank=True)
    tiktok_url = models.URLField(blank=True)
    youtube_url = models.URLField(blank=True)
    google_map_url = models.URLField(blank=True, help_text='Google Maps embed URL for contact page')
    google_map_embed = models.TextField(blank=True, help_text='Full Google Maps iframe embed code (optional, overrides URL)')

    class Meta:
        verbose_name = 'Site Configuration'
        verbose_name_plural = 'Site Configuration'

    def __str__(self):
        return self.company_name

    def save(self, *args, **kwargs):
        # Singleton — only one config allowed
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def get(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj


class HeroImage(models.Model):
    page = models.CharField(max_length=50, choices=NAV_LINK_CHOICES, unique=True)
    image = models.ImageField(upload_to='heroes/')
    title = models.CharField(max_length=200, blank=True)
    subtitle = models.CharField(max_length=300, blank=True)

    def __str__(self):
        return f"Hero: {self.get_page_display()}"


class Enquiry(models.Model):
    property_id = models.CharField(max_length=20)
    property_title = models.CharField(max_length=255, blank=True)
    purpose = models.CharField(max_length=10, default='sale')
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = 'Enquiries'

    def __str__(self):
        return f"{self.name} — {self.property_id}"
