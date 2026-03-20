from django.db import models
from django.contrib.auth.models import User

PROPERTY_TYPE_CHOICES = [
    ('House', 'House'),
    ('Land', 'Land'),
    ('Flat', 'Flat'),
    ('Apartment', 'Apartment'),
    ('Commercial Property', 'Commercial Property'),
    ('Residential Property', 'Residential Property'),
]

PROPERTY_FACE_CHOICES = [
    ('North', 'North'), ('South', 'South'), ('East', 'East'), ('West', 'West'),
    ('North-East', 'North-East'), ('North-West', 'North-West'),
    ('South-East', 'South-East'), ('South-West', 'South-West'),
]

ROAD_TYPE_CHOICES = [
    ('Blacktopped', 'Blacktopped'), ('Graveled', 'Graveled'),
    ('Soil', 'Soil'), ('No Road', 'No Road'),
]

STATUS_CHOICES = [
    ('pending', 'Pending Review'),
    ('approved', 'Approved'),
    ('rejected', 'Rejected'),
]

NEPAL_DISTRICTS = [
    ('Achham', 'Achham'), ('Arghakhanchi', 'Arghakhanchi'), ('Baglung', 'Baglung'),
    ('Baitadi', 'Baitadi'), ('Bajhang', 'Bajhang'), ('Bajura', 'Bajura'),
    ('Banke', 'Banke'), ('Bara', 'Bara'), ('Bardiya', 'Bardiya'),
    ('Bhaktapur', 'Bhaktapur'), ('Bhojpur', 'Bhojpur'), ('Chitwan', 'Chitwan'),
    ('Dadeldhura', 'Dadeldhura'), ('Dailekh', 'Dailekh'), ('Dang', 'Dang'),
    ('Darchula', 'Darchula'), ('Dhading', 'Dhading'), ('Dhankuta', 'Dhankuta'),
    ('Dhanusa', 'Dhanusa'), ('Dolakha', 'Dolakha'), ('Dolpa', 'Dolpa'),
    ('Doti', 'Doti'), ('Eastern Rukum', 'Eastern Rukum'), ('Gorkha', 'Gorkha'),
    ('Gulmi', 'Gulmi'), ('Humla', 'Humla'), ('Ilam', 'Ilam'),
    ('Jajarkot', 'Jajarkot'), ('Jhapa', 'Jhapa'), ('Jumla', 'Jumla'),
    ('Kailali', 'Kailali'), ('Kalikot', 'Kalikot'), ('Kanchanpur', 'Kanchanpur'),
    ('Kapilvastu', 'Kapilvastu'), ('Kaski', 'Kaski'), ('Kathmandu', 'Kathmandu'),
    ('Kavrepalanchok', 'Kavrepalanchok'), ('Khotang', 'Khotang'), ('Lalitpur', 'Lalitpur'),
    ('Lamjung', 'Lamjung'), ('Mahottari', 'Mahottari'), ('Makwanpur', 'Makwanpur'),
    ('Manang', 'Manang'), ('Morang', 'Morang'), ('Mugu', 'Mugu'),
    ('Mustang', 'Mustang'), ('Myagdi', 'Myagdi'), ('Nawalpur', 'Nawalpur'),
    ('Nuwakot', 'Nuwakot'), ('Okhaldhunga', 'Okhaldhunga'), ('Palpa', 'Palpa'),
    ('Panchthar', 'Panchthar'), ('Parbat', 'Parbat'), ('Parsa', 'Parsa'),
    ('Pyuthan', 'Pyuthan'), ('Ramechhap', 'Ramechhap'), ('Rasuwa', 'Rasuwa'),
    ('Rautahat', 'Rautahat'), ('Rolpa', 'Rolpa'), ('Rupandehi', 'Rupandehi'),
    ('Salyan', 'Salyan'), ('Sankhuwasabha', 'Sankhuwasabha'), ('Saptari', 'Saptari'),
    ('Sarlahi', 'Sarlahi'), ('Sindhuli', 'Sindhuli'), ('Sindhupalchok', 'Sindhupalchok'),
    ('Siraha', 'Siraha'), ('Solukhumbu', 'Solukhumbu'), ('Sunsari', 'Sunsari'),
    ('Surkhet', 'Surkhet'), ('Syangja', 'Syangja'), ('Tanahu', 'Tanahu'),
    ('Taplejung', 'Taplejung'), ('Terhathum', 'Terhathum'), ('Udayapur', 'Udayapur'),
    ('Western Rukum', 'Western Rukum'),
]


class BaseProperty(models.Model):
    property_id = models.CharField(max_length=20, unique=True)
    title = models.CharField(max_length=255)
    property_type = models.CharField(max_length=50, choices=PROPERTY_TYPE_CHOICES)
    district = models.CharField(max_length=100, choices=NEPAL_DISTRICTS)
    city = models.CharField(max_length=100)
    area = models.CharField(max_length=100)
    municipality = models.CharField(max_length=100, blank=True)
    ward_no = models.CharField(max_length=10, blank=True)
    price = models.CharField(max_length=100)
    negotiable = models.BooleanField(default=False)
    property_area = models.CharField(max_length=50, blank=True)
    property_face = models.CharField(max_length=20, choices=PROPERTY_FACE_CHOICES, blank=True)
    road_type = models.CharField(max_length=20, choices=ROAD_TYPE_CHOICES, blank=True)
    road_access = models.CharField(max_length=50, blank=True)
    description = models.TextField()
    landmark = models.CharField(max_length=200, blank=True)
    ring_road = models.CharField(max_length=50, blank=True)
    # Facilities
    hospital = models.CharField(max_length=50, blank=True)
    airport = models.CharField(max_length=50, blank=True)
    pharmacy = models.CharField(max_length=50, blank=True)
    bhatbhateni = models.CharField(max_length=50, blank=True)
    school = models.CharField(max_length=50, blank=True)
    college = models.CharField(max_length=50, blank=True)
    gym = models.CharField(max_length=50, blank=True)
    public_transport = models.CharField(max_length=50, blank=True)
    police_station = models.CharField(max_length=50, blank=True)
    pashupatinath = models.CharField(max_length=50, blank=True)
    boudhanath = models.CharField(max_length=50, blank=True)
    atm = models.CharField(max_length=50, blank=True)
    hotel = models.CharField(max_length=50, blank=True)
    restaurant = models.CharField(max_length=50, blank=True)
    banquet = models.CharField(max_length=50, blank=True)
    ward_office = models.CharField(max_length=50, blank=True)
    # Meta
    is_exclusive = models.BooleanField(default=False)
    views = models.PositiveIntegerField(default=0)
    date_posted = models.DateField(auto_now_add=True)
    image = models.ImageField(upload_to='properties/', blank=True, null=True)
    # Status & ownership
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='approved')
    is_sold = models.BooleanField(default=False, help_text='Mark as sold — moves property to the Sold page')
    submitted_by = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL, related_name='%(class)s_submissions')

    class Meta:
        abstract = True
        ordering = ['-date_posted']

    def __str__(self):
        return f"{self.property_id} - {self.title}"


class SaleProperty(BaseProperty):
    home_loan_available = models.BooleanField(default=False)

    class Meta:
        verbose_name = 'Sale Property'
        verbose_name_plural = 'Sale Properties'


class RentProperty(BaseProperty):
    rent_per_month = models.CharField(max_length=100, blank=True)

    class Meta:
        verbose_name = 'Rent Property'
        verbose_name_plural = 'Rent Properties'


class PropertyImage(models.Model):
    """Up to 5 extra images + 1 video per property (sale or rent)."""
    sale_property = models.ForeignKey(SaleProperty, null=True, blank=True, on_delete=models.CASCADE, related_name='extra_images')
    rent_property = models.ForeignKey(RentProperty, null=True, blank=True, on_delete=models.CASCADE, related_name='extra_images')
    image = models.ImageField(upload_to='properties/', blank=True, null=True)
    video = models.FileField(upload_to='properties/videos/', blank=True, null=True)
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        prop = self.sale_property or self.rent_property
        return f"Media for {prop}"
