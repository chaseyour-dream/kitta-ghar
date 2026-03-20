import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from properties.models import SaleProperty, RentProperty
from reviews.models import Review
from faqs.models import FAQ
from datetime import date

# Sale Properties
SaleProperty.objects.get_or_create(
    property_id='8601',
    defaults=dict(
        title='Land for Sale at Suryabinayak',
        property_type='Land',
        district='Bhaktapur',
        city='Bhaktapur',
        area='Suryabinayak',
        municipality='Suryabinayak',
        ward_no='05',
        price='3 Crore 10 Lakh',
        negotiable=True,
        property_area='5 Aana',
        property_face='South',
        road_type='Blacktopped',
        road_access='13 Feet',
        description='Lalpurja Nepal brings you the wonderful land from Suryabinayak, Bhaktapur. The total land area of this property is 5 Aana with South facing and 13 feet road access touches this property. The price range of this property is very affordable. Also, Lalpurja Nepal provides home loans on this property at a very low-interest rate.',
        landmark='Suryabinayak | Thapa Banquet',
        ring_road='4km',
        hospital='3km',
        airport='14km',
        pharmacy='500m',
        bhatbhateni='5km',
        school='500m',
        college='3km',
        gym='300m',
        public_transport='1.7km',
        police_station='1.7km',
        pashupatinath='7km',
        boudhanath='9km',
        atm='200m',
        hotel='500m',
        restaurant='1km',
        banquet='800m',
        ward_office='400m',
        is_exclusive=True,
        views=1955,
        home_loan_available=True,
    )
)

SaleProperty.objects.get_or_create(
    property_id='8602',
    defaults=dict(
        title='House for Sale at Kathmandu',
        property_type='House',
        district='Kathmandu',
        city='Kathmandu',
        area='Baneshwor',
        municipality='Kathmandu Metropolitan',
        ward_no='10',
        price='2 Crore 50 Lakh',
        negotiable=True,
        property_area='3 Aana',
        property_face='East',
        road_type='Blacktopped',
        road_access='20 Feet',
        description='Beautiful house for sale in Baneshwor, Kathmandu. Well connected to all major facilities.',
        landmark='Baneshwor Chowk',
        ring_road='1km',
        hospital='500m',
        airport='8km',
        school='300m',
        atm='100m',
        is_exclusive=True,
        views=850,
    )
)

SaleProperty.objects.get_or_create(
    property_id='8603',
    defaults=dict(
        title='Flat for Sale at Lalitpur',
        property_type='Flat',
        district='Lalitpur',
        city='Lalitpur',
        area='Pulchowk',
        municipality='Lalitpur Metropolitan',
        ward_no='03',
        price='1 Crore 80 Lakh',
        negotiable=False,
        property_area='1200 Sqft',
        property_face='North',
        road_type='Blacktopped',
        road_access='16 Feet',
        description='Modern flat for sale in Pulchowk, Lalitpur. Close to embassies and IT hub.',
        landmark='Pulchowk Engineering Campus',
        hospital='1km',
        airport='10km',
        school='500m',
        atm='200m',
        is_exclusive=False,
        views=420,
    )
)

# Rent Properties
RentProperty.objects.get_or_create(
    property_id='R1001',
    defaults=dict(
        title='Apartment for Rent at Thamel',
        property_type='Apartment',
        district='Kathmandu',
        city='Kathmandu',
        area='Thamel',
        municipality='Kathmandu Metropolitan',
        ward_no='16',
        price='25,000/month',
        rent_per_month='25,000',
        negotiable=True,
        property_area='800 Sqft',
        property_face='South',
        road_type='Blacktopped',
        road_access='12 Feet',
        description='Fully furnished apartment for rent in the heart of Thamel. Perfect for expats and tourists.',
        landmark='Thamel Chowk',
        hospital='2km',
        airport='6km',
        school='1km',
        atm='100m',
        is_exclusive=True,
        views=320,
    )
)

RentProperty.objects.get_or_create(
    property_id='R1002',
    defaults=dict(
        title='Commercial Property for Rent at New Road',
        property_type='Commercial Property',
        district='Kathmandu',
        city='Kathmandu',
        area='New Road',
        municipality='Kathmandu Metropolitan',
        ward_no='23',
        price='80,000/month',
        rent_per_month='80,000',
        negotiable=True,
        property_area='2000 Sqft',
        property_face='East',
        road_type='Blacktopped',
        road_access='30 Feet',
        description='Prime commercial space for rent at New Road, Kathmandu. High footfall area ideal for retail.',
        landmark='New Road Gate',
        hospital='1km',
        airport='7km',
        atm='50m',
        is_exclusive=False,
        views=560,
    )
)

# Reviews
reviews_data = [
    ('Ramesh Sharma', 5, 'Excellent service! Found my dream property through Lalpurja Nepal. The team was very professional and helpful throughout the process.', date(2025, 11, 10)),
    ('Sita Thapa', 5, 'Very trustworthy platform. All property details were accurate and the staff guided us perfectly. Highly recommended!', date(2025, 10, 25)),
    ('Bikash Karki', 4, 'Good experience overall. The website is easy to use and has a wide variety of properties. Will definitely use again.', date(2025, 10, 5)),
    ('Anita Maharjan', 5, 'Lalpurja Nepal made our property search so easy. Great listings and responsive team. 5 stars!', date(2025, 9, 18)),
    ('Suresh Poudel', 4, 'Found a great land deal through this platform. The home loan assistance was a big plus. Thank you Lalpurja!', date(2025, 9, 1)),
    ('Priya Shrestha', 5, 'Amazing platform for Nepal real estate. Very detailed property information and genuine listings.', date(2025, 8, 20)),
]

for name, rating, text, dt in reviews_data:
    Review.objects.get_or_create(
        reviewer_name=name,
        defaults=dict(rating=rating, review_text=text, date_posted=dt, is_active=True)
    )

# FAQs
faqs_data = [
    ('What is Lalpurja Nepal?', 'Lalpurja Nepal is a leading real estate platform in Nepal that connects property buyers, sellers, and renters. We provide verified property listings across all 77 districts of Nepal.', 1),
    ('How do I buy a property through Lalpurja Nepal?', 'Browse our listings, find a property you like, and contact us through the property detail page. Our team will guide you through the entire buying process including legal documentation.', 2),
    ('Does Lalpurja Nepal provide home loans?', 'Yes! Lalpurja Nepal has partnerships with leading banks and financial institutions in Nepal to provide home loans at competitive interest rates for eligible properties.', 3),
    ('Are the property listings verified?', 'All properties listed on Lalpurja Nepal go through a verification process. We ensure that property details, ownership documents, and pricing information are accurate before publishing.', 4),
    ('Can I list my property on Lalpurja Nepal?', 'Yes, you can list your property for sale or rent on our platform. Contact us through our website or visit our office to get started with the listing process.', 5),
    ('What documents are required to buy property in Nepal?', 'You typically need citizenship certificate, land ownership certificate (Lalpurja), tax clearance certificate, and municipality approval. Our team will guide you through all required documentation.', 6),
    ('How is property area measured in Nepal?', 'In Nepal, land is commonly measured in Ropani, Aana, Paisa, and Dam in hilly areas, and Bigha, Kattha, and Dhur in Terai regions. We display measurements in the local unit used for each property.', 7),
    ('What is the process for renting a property?', 'Find a rental property on our platform, contact us, and we will arrange a site visit. Once you decide, we help with the rental agreement and move-in process.', 8),
]

for q, a, order in faqs_data:
    FAQ.objects.get_or_create(question=q, defaults=dict(answer=a, order=order, is_active=True))

print("Seed data created successfully!")
