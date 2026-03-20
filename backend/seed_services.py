import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from about.models import Service

SERVICES = [
    ('Property Listings', '🏠', 'Lalpurja Nepal assists property owners in listing their properties for sale or rent on various platforms, ensuring maximum exposure to potential buyers or tenants.', 0),
    ('Mortgage / Loan Support', '🏦', 'At Lalpurja Nepal, we assist you in finding suitable mortgage options, helping you navigate the complex process of securing financing for your property.', 1),
    ('Property Marketing', '📸', 'Our team creates effective marketing strategies to promote properties, including professional photography, virtual tours, and online advertising.', 2),
    ('Buyer/Tenant Representation', '🤝', 'Lalpurja Nepal helps buyers and tenants find the perfect properties based on their preferences, budget, and requirements.', 3),
    ('Seller/Landlord Representation', '🏷️', 'We work with sellers and landlords to accurately price properties, negotiate offers, and manage the sales or rental process.', 4),
    ('Market Analysis', '📊', "Benefit from Lalpurja Nepal's insights into current market trends, aiding you in making informed decisions about pricing, timing, and property strategy.", 5),
    ('Property Valuation', '💎', 'We offer expert property valuation services, determining the market value based on factors such as location, condition, and comparable sales.', 6),
    ('Negotiation', '🤜', "Our team acts as intermediaries during negotiations, ensuring favorable terms for clients, whether you're a buyer, seller, landlord, or tenant.", 7),
    ('Paperwork & Documentation', '📋', 'We handle the intricate paperwork involved in real estate transactions, ensuring all legal and regulatory requirements are met seamlessly.', 8),
    ('Property Tours', '🚗', "We arrange property viewings, providing valuable insights into each property's unique features and benefits.", 9),
    ('Market Insights', '📈', "Stay informed with Lalpurja Nepal's local real estate market insights, guiding your strategic decisions about buying, selling, or renting.", 10),
    ('Contract Guidance', '📝', 'Count on us to guide you through complex contracts and agreements, ensuring complete understanding and compliance with all terms.', 11),
    ('Property Management', '🔑', 'Our comprehensive services extend to property management, covering rent collection, maintenance coordination, and tenant communication.', 12),
    ('Investment Advice', '💡', 'Our expert team offers valuable guidance on real estate investment strategies, identifying potential opportunities tailored to your goals.', 13),
]

created = 0
for title, icon, description, order in SERVICES:
    obj, was_created = Service.objects.get_or_create(
        title=title,
        defaults=dict(icon=icon, description=description, order=order, is_active=True)
    )
    if was_created:
        created += 1
        print(f'  Created: {icon} {title}')
    else:
        # Update existing to ensure data is current
        obj.icon = icon
        obj.description = description
        obj.order = order
        obj.is_active = True
        obj.save()
        print(f'  Updated: {icon} {title}')

print(f'\nDone! {created} new services created, {len(SERVICES) - created} updated.')
