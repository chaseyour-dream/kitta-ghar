import { getSoldProperties } from '@/lib/api';
import Link from 'next/link';

const TYPE_ICON: Record<string, string> = {
  'Land': '🌿', 'Flat': '🏢', 'Apartment': '🏬',
  'Commercial Property': '🏪', 'Residential Property': '🏡', 'House': '🏠',
};

export default async function SoldPropertiesPage() {
  const properties = await getSoldProperties();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative py-16 flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute top-0 right-0 w-72 h-72 bg-green-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-green-400 font-medium">Sold Properties</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">Sold Properties</h1>
          <p className="text-slate-400 mt-1">Properties that have been successfully sold or rented out.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">{properties.length}</span> sold properties
          </p>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏷️</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No sold properties yet</h3>
            <p className="text-gray-400 mb-6">Check back later or browse available listings.</p>
            <Link href="/properties/sale" className="bg-red-600 text-white px-6 py-3 rounded-full font-medium hover:bg-red-700 transition-colors">
              Browse for Sale
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map(p => {
              const icon = TYPE_ICON[p.property_type] ?? '🏠';
              const price = p.purpose === 'rent' && p.rent_per_month
                ? `Rs. ${p.rent_per_month}`
                : `Rs. ${p.price}`;
              return (
                <div key={p.property_id} className="relative rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.12)] aspect-[4/3] cursor-default select-none">
                  {/* Image */}
                  {p.image ? (
                    <img src={p.image} alt={p.title} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                      <span className="text-7xl opacity-20">{icon}</span>
                    </div>
                  )}
                  {/* Sold badge */}
                  <div className="absolute top-3 left-3 z-10 bg-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md uppercase tracking-wide">
                    {p.purpose === 'rent' ? 'Rented Out' : 'Sold'}
                  </div>
                  {/* Info overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-16 pb-4 px-4">
                    <h3 className="font-bold text-white text-sm leading-snug line-clamp-2 mb-1.5">{p.title}</h3>
                    <div className="flex items-center gap-1.5 text-white/65 text-xs mb-2.5">
                      <svg className="w-3 h-3 flex-shrink-0 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                      </svg>
                      <span className="truncate">{p.area}, {p.city}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-orange-400 font-extrabold text-base">{price}</span>
                      {p.property_area && (
                        <span className="text-white/55 text-xs bg-white/10 px-2 py-0.5 rounded-md">{p.property_area}</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
