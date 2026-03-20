import { getSaleProperty, getRentProperty, Property } from '@/lib/api';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import EnquiryForm from '@/components/EnquiryForm';
import PropertyImageGallery from '@/components/PropertyImageGallery';

interface Props {
  params: Promise<{ purpose: string; id: string }>;
}

function FacilityRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className="text-sm font-medium text-gray-800">{value}</span>
    </div>
  );
}

function OverviewRow({ label, value }: { label: string; value: string }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-0.5">
      <span className="text-xs text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-semibold text-gray-800">{value}</span>
    </div>
  );
}

export default async function PropertyDetailPage({ params }: Props) {
  const { purpose, id } = await params;
  const isRent = purpose === 'rent';

  const property: Property | null = isRent
    ? await getRentProperty(id)
    : await getSaleProperty(id);

  if (!property) notFound();

  const displayPrice = isRent && property.rent_per_month
    ? `Rs. ${property.rent_per_month} / month`
    : `Rs. ${property.price}`;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-red-600">Home</Link>
          <span>/</span>
          <Link href={`/properties/${purpose}`} className="hover:text-red-600 capitalize">{isRent ? 'Rent' : 'Sale'}</Link>
          <span>/</span>
          <span className="text-gray-900 truncate max-w-xs">{property.title}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <PropertyImageGallery
              mainImage={property.image}
              extraImages={property.extra_images ?? []}
              title={property.title}
              propertyType={property.property_type}
              isExclusive={property.is_exclusive}
              isRent={isRent}
              negotiable={property.negotiable}
            />

            {/* Title & Price */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-1">Property ID: {property.property_id}</p>
                  <h1 className="text-2xl font-bold text-gray-900 leading-tight">{property.title}</h1>
                  <p className="text-gray-500 mt-1 flex items-center gap-1">
                    <span>📍</span> {property.area}, {property.city}, {property.district}
                    {property.landmark && <span className="text-gray-400"> · {property.landmark}</span>}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-red-600">{displayPrice}</div>
                  {property.property_area && <div className="text-sm text-gray-500 mt-0.5">{property.property_area} · {property.property_type}</div>}
                </div>
              </div>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400">
                <span>👁 {property.views} views</span>
                <span>📅 {new Date(property.date_posted).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-3">Property Details</h2>
              <p className="text-gray-600 leading-relaxed">{property.description}</p>
            </div>

            {/* Overview */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <OverviewRow label="Property Type" value={property.property_type} />
                <OverviewRow label="Property Face" value={property.property_face} />
                <OverviewRow label="Road Type" value={property.road_type} />
                <OverviewRow label="Negotiable" value={property.negotiable ? 'Yes' : 'No'} />
                <OverviewRow label="City & Area" value={`${property.city}, ${property.area}`} />
                <OverviewRow label="Pricing" value={property.price} />
                <OverviewRow label="Purpose" value={isRent ? 'Rent' : 'Sale'} />
                <OverviewRow label="Property Area" value={property.property_area} />
                <OverviewRow label="Road Access" value={property.road_access} />
                <OverviewRow label="Municipality" value={property.municipality} />
                <OverviewRow label="Ward No." value={property.ward_no} />
                <OverviewRow label="Ring Road" value={property.ring_road} />
                {isRent && property.rent_per_month && <OverviewRow label="Rent/Month" value={`Rs. ${property.rent_per_month}`} />}
                {!isRent && property.home_loan_available !== undefined && (
                  <OverviewRow label="Home Loan" value={property.home_loan_available ? 'Available' : 'Not Available'} />
                )}
              </div>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-2">Facilities</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div>
                  <FacilityRow label="🏥 Hospital" value={property.hospital} />
                  <FacilityRow label="✈️ Airport" value={property.airport} />
                  <FacilityRow label="💊 Pharmacy" value={property.pharmacy} />
                  <FacilityRow label="🛒 Bhatbhateni" value={property.bhatbhateni} />
                  <FacilityRow label="🏫 School" value={property.school} />
                  <FacilityRow label="🎓 College" value={property.college} />
                  <FacilityRow label="💪 Gym" value={property.gym} />
                  <FacilityRow label="🚌 Public Transport" value={property.public_transport} />
                </div>
                <div>
                  <FacilityRow label="👮 Police Station" value={property.police_station} />
                  <FacilityRow label="🛕 Pashupatinath" value={property.pashupatinath} />
                  <FacilityRow label="🕌 Boudhanath" value={property.boudhanath} />
                  <FacilityRow label="🏧 ATM" value={property.atm} />
                  <FacilityRow label="🏨 Hotel" value={property.hotel} />
                  <FacilityRow label="🍽️ Restaurant" value={property.restaurant} />
                  <FacilityRow label="🎉 Banquet" value={property.banquet} />
                  <FacilityRow label="🏛️ Ward Office" value={property.ward_office} />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-4 overflow-hidden">
              {/* Quick Facts */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-5 border-b border-red-100">
                <h4 className="font-semibold text-gray-800 mb-3 text-sm">Quick Facts</h4>
                <div className="space-y-2">
                  {[
                    { icon: '📐', label: 'Area', val: property.property_area },
                    { icon: '🧭', label: 'Facing', val: property.property_face },
                    { icon: '🛣️', label: 'Road', val: property.road_access },
                    { icon: '🏙️', label: 'District', val: property.district },
                  ].filter(f => f.val).map(f => (
                    <div key={f.label} className="flex items-center gap-2 text-sm">
                      <span>{f.icon}</span>
                      <span className="text-gray-500">{f.label}:</span>
                      <span className="font-medium text-gray-800">{f.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact + Enquiry Form */}
              <div className="p-6">
                <h3 className="font-bold text-gray-900 mb-1">Interested in this property?</h3>
                <p className="text-sm text-gray-500 mb-4">Contact our team for more details and site visits.</p>

                <div className="flex gap-2 mb-5">
                  <a href="tel:+977-1-XXXXXXX" className="flex-1 flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm">
                    📞 Call
                  </a>
                  <a href="https://wa.me/977XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm">
                    💬 WhatsApp
                  </a>
                </div>

                <div className="border-t border-gray-100 pt-5">
                  <p className="text-sm font-semibold text-gray-700 mb-3">✉️ Send Enquiry</p>
                  <EnquiryForm
                    propertyId={property.property_id}
                    propertyTitle={property.title}
                    purpose={purpose}
                  />
                </div>

                <div className="mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400 text-center">
                  Property ID: <span className="font-semibold text-gray-600">{property.property_id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
