from django.db import models


ICON_CHOICES = [
    ('🏠', '🏠 House'),
    ('🏦', '🏦 Bank / Loan'),
    ('📸', '📸 Photography'),
    ('🤝', '🤝 Handshake'),
    ('🏷️', '🏷️ Tag'),
    ('📊', '📊 Chart'),
    ('💎', '💎 Diamond'),
    ('🤜', '🤜 Fist'),
    ('📋', '📋 Clipboard'),
    ('🚗', '🚗 Car'),
    ('📈', '📈 Trending Up'),
    ('📝', '📝 Memo'),
    ('🔑', '🔑 Key'),
    ('💡', '💡 Idea'),
    ('✅', '✅ Verified'),
    ('📍', '📍 Location'),
    ('🏢', '🏢 Office'),
    ('🌿', '🌿 Land'),
    ('🏡', '🏡 Home'),
    ('🏬', '🏬 Apartment'),
    ('🏪', '🏪 Commercial'),
    ('💰', '💰 Money'),
    ('🔒', '🔒 Security'),
    ('📞', '📞 Phone'),
    ('🌐', '🌐 Global'),
    ('⭐', '⭐ Star'),
    ('🎯', '🎯 Target'),
    ('🛡️', '🛡️ Shield'),
]


class TeamMember(models.Model):
    name = models.CharField(max_length=100)
    position = models.CharField(max_length=100)
    photo = models.ImageField(upload_to='team/', blank=True, null=True)
    bio = models.TextField(blank=True)
    facebook = models.URLField(blank=True)
    instagram = models.URLField(blank=True)
    tiktok = models.URLField(blank=True)
    youtube = models.URLField(blank=True)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', 'name']

    def __str__(self):
        return f"{self.name} — {self.position}"


class Branch(models.Model):
    name = models.CharField(max_length=100)
    address = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    district = models.CharField(max_length=100, blank=True, help_text='District this branch covers (used to filter properties)')
    phone = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    map_url = models.URLField(blank=True)
    is_main = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-is_main', 'order']

    def __str__(self):
        return f"{self.name} — {self.city}"


class Founder(models.Model):
    name = models.CharField(max_length=100)
    title = models.CharField(max_length=100, default='Founder & CEO')
    photo = models.ImageField(upload_to='founder/', blank=True, null=True)
    message = models.TextField()
    facebook = models.URLField(blank=True)
    instagram = models.URLField(blank=True)
    linkedin = models.URLField(blank=True)

    def __str__(self):
        return self.name


class TermsAndConditions(models.Model):
    content = models.TextField()
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = 'Terms and Conditions'
        verbose_name_plural = 'Terms and Conditions'

    def __str__(self):
        return f"Terms & Conditions (updated {self.updated_at.date()})"


class AboutPage(models.Model):
    image = models.ImageField(upload_to='about/', blank=True, null=True)
    heading = models.CharField(max_length=200, default='About Lalpurja Nepal')
    description = models.TextField()

    class Meta:
        verbose_name = 'About Page'

    def __str__(self):
        return self.heading


class Service(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.CharField(max_length=10, choices=ICON_CHOICES, blank=True, default='🏠')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class WhyChooseUs(models.Model):
    icon = models.CharField(max_length=10, choices=ICON_CHOICES, default='✅')
    title = models.CharField(max_length=100)
    description = models.CharField(max_length=300)
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Why Choose Us Item'
        verbose_name_plural = 'Why Choose Us Items'

    def __str__(self):
        return self.title


class WhyChooseStat(models.Model):
    value = models.CharField(max_length=20, help_text='e.g. 500+')
    label = models.CharField(max_length=100, help_text='e.g. Happy Clients')
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order']
        verbose_name = 'Why Choose Us Stat'
        verbose_name_plural = 'Why Choose Us Stats'

    def __str__(self):
        return f"{self.value} {self.label}"
