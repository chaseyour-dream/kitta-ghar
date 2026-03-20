import { getSaleProperties, getRentProperties, getHero, Property } from '@/lib/api';
import PropertyCard from '@/components/PropertyCard';
import Link from 'next/link';

interface Props {
  params: Promise<{ purpose: string }>;
  searchParams: Promise<Record<string, string>>;
}

export default async function PropertiesPage({ params, searchParams }: Props) {
  const { purpose } = await params;
  const sp = await searchParams;
  const resolvedPurpose = purpose === 'rent' ? 'rent' : 'sale';

  const filterParams: Record<string, string> = {};
  if (sp.type) filterParams.type = sp.type;
  if (sp.area) filterParams.area = sp.area;
  if (sp.exclusive === 'true') filterParams.exclusive = 'true';

  const [properties, hero] = await Promise.all([
    resolvedPurpose === 'sale' ? getSaleProperties(filterParams) : getRentProperties(filterParams),
    getHero(resolvedPurpose),
  ]);

  const title = resolvedPurpose === 'sale' ? 'Properties for Sale' : 'Properties for Rent';

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="relative py-16 flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {hero?.image && <img src={hero.image} alt={title} className="absolute inset-0 w-full h-full object-cover opacity-30" />}
        <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-orange-400 font-medium">{title}</span>
            {sp.type && <><span>/</span><span className="text-slate-300">{sp.type}</span></>}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white">{hero?.title || title}</h1>
          {sp.type && <p className="text-slate-400 mt-1">{sp.type}{sp.area ? ` in ${sp.area}` : ''}</p>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Simple top bar */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900">{properties.length}</span> properties found
            {sp.type && <span className="ml-1 text-gray-400">· {sp.type}{sp.area ? ` in ${sp.area}` : ''}</span>}
          </p>
          <div className="flex gap-2">
            <Link href={`/properties/sale${sp.type ? `?type=${encodeURIComponent(sp.type)}` : ''}`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${resolvedPurpose === 'sale' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              Buy
            </Link>
            <Link href={`/properties/rent${sp.type ? `?type=${encodeURIComponent(sp.type)}` : ''}`}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${resolvedPurpose === 'rent' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              Rent
            </Link>
          </div>
        </div>

        {properties.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏠</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No properties found</h3>
            <p className="text-gray-400 mb-6">Try browsing all properties.</p>
            <Link href={`/properties/${resolvedPurpose}`} className="bg-red-600 text-white px-6 py-3 rounded-full font-medium hover:bg-red-700 transition-colors">
              View All
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(properties as Property[]).map(p => (
              <PropertyCard key={p.property_id} property={p} purpose={resolvedPurpose as 'sale' | 'rent'} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
