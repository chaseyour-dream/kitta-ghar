from django.db import models


class Review(models.Model):
    RATING_CHOICES = [(i, str(i)) for i in range(1, 6)]

    reviewer_name = models.CharField(max_length=100)
    reviewer_avatar = models.ImageField(upload_to='reviews/', blank=True, null=True)
    rating = models.IntegerField(choices=RATING_CHOICES, default=5)
    review_text = models.TextField()
    date_posted = models.DateField()
    order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['order', '-date_posted']

    def __str__(self):
        return f"{self.reviewer_name} - {self.rating}★"
