import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from about.models import WhyChooseUs, WhyChooseStat

WHY_ITEMS = [
    ('✅', 'Verified Listings',  'Every property is verified by our team before publishing.', 0),
    ('🏦', 'Home Loan Help',     'We connect you with banks for competitive home loan rates.', 1),
    ('📍', '77 Districts',       'Properties available across all 77 districts of Nepal.', 2),
    ('🤝', 'Expert Guidance',    'Our team guides you through every step of the process.', 3),
]

WHY_STATS = [
    ('500+', 'Happy Clients', 0),
    ('77',   'Districts Covered', 1),
    ('10+',  'Years Experience', 2),
    ('100%', 'Verified Listings', 3),
]

for icon, title, desc, order in WHY_ITEMS:
    obj, created = WhyChooseUs.objects.get_or_create(title=title, defaults=dict(icon=icon, description=desc, order=order))
    if not created:
        obj.icon = icon; obj.description = desc; obj.order = order; obj.save()
    print(f"{'Created' if created else 'Updated'}: {icon} {title}")

for value, label, order in WHY_STATS:
    obj, created = WhyChooseStat.objects.get_or_create(label=label, defaults=dict(value=value, order=order))
    if not created:
        obj.value = value; obj.order = order; obj.save()
    print(f"{'Created' if created else 'Updated'}: {value} {label}")

print('\nDone!')
