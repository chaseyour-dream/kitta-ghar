import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from termsapp.models import TermsSection, TermsPoint

TermsPoint.objects.all().delete()
TermsSection.objects.all().delete()

gov = TermsSection.objects.create(
    category='government',
    title='Government Terms & Conditions',
    subtitle='Regulations and legal requirements set by the Government of Nepal for real estate transactions.',
    order=1,
)

TermsPoint.objects.bulk_create([
    TermsPoint(section=gov, heading='Land Registration Act', body='All property transactions must be registered at the concerned District Land Revenue Office (Malpot) as per the Land Registration Act 2021 BS.', order=1),
    TermsPoint(section=gov, heading='Citizenship Requirement', body='Only Nepali citizens are permitted to purchase land or property in Nepal. Foreign nationals are not allowed to own land under current law.', order=2),
    TermsPoint(section=gov, heading='Capital Gains Tax', body='A capital gains tax of 5% (individuals) or 10% (entities) is applicable on profit earned from the sale of land or property.', order=3),
    TermsPoint(section=gov, heading='Land Use Zoning', body='Properties must be used in accordance with the land use zoning plan issued by the local municipality or metropolitan city office.', order=4),
    TermsPoint(section=gov, heading='Transfer Deed (Rajinama)', body='A legal transfer deed (Rajinama) must be executed and signed by both parties in the presence of a government official for the transaction to be valid.', order=5),
    TermsPoint(section=gov, heading='Lalpurja Verification', body='The original Lalpurja (land ownership certificate) must be verified at the Land Revenue Office before any sale or purchase agreement is finalized.', order=6),
])

comp = TermsSection.objects.create(
    category='company',
    title='Company Terms & Conditions',
    subtitle='Terms governing the use of Lalpurja Nepal\'s services, listings, and platform.',
    order=2,
)

TermsPoint.objects.bulk_create([
    TermsPoint(section=comp, heading='Listing Accuracy', body='All property listings submitted to Lalpurja Nepal must contain accurate and truthful information. Misleading listings will be removed without notice.', order=1),
    TermsPoint(section=comp, heading='Service Commission', body='Lalpurja Nepal charges a service commission upon successful completion of a property transaction. Commission rates are agreed upon prior to listing.', order=2),
    TermsPoint(section=comp, heading='No Guarantee of Sale', body='Lalpurja Nepal acts as an intermediary and does not guarantee the sale, purchase, or rental of any listed property within a specific timeframe.', order=3),
    TermsPoint(section=comp, heading='Confidentiality', body='Client information and transaction details are kept strictly confidential and will not be shared with third parties without explicit consent.', order=4),
    TermsPoint(section=comp, heading='Platform Use', body='Users of the Lalpurja Nepal website agree not to misuse the platform for fraudulent listings, spam, or any activity that violates Nepali law.', order=5),
    TermsPoint(section=comp, heading='Dispute Resolution', body='Any disputes arising from transactions facilitated by Lalpurja Nepal shall first be resolved through mutual negotiation, and if unresolved, through the appropriate legal channels in Nepal.', order=6),
])

print("Terms seeded successfully.")
