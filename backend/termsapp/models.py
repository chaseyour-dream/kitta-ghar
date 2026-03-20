from django.db import models

CATEGORY_CHOICES = [
    ('government', 'Government Terms & Conditions'),
    ('company', 'Company Terms & Conditions'),
]


class TermsSection(models.Model):
    """A category card — either Government or Company T&C."""
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES, unique=True)
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=500, blank=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class TermsPoint(models.Model):
    """An individual bullet point under a TermsSection."""
    section = models.ForeignKey(TermsSection, on_delete=models.CASCADE, related_name='points')
    heading = models.CharField(max_length=255, blank=True, help_text='Optional bold heading for this point')
    body = models.TextField()
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.section.category} — {self.heading or self.body[:60]}"
