'use client';
import { useRouter } from 'next/navigation';

const PROPERTY_TYPES = ['House', 'Land', 'Flat', 'Apartment', 'Commercial Property', 'Residential Property'];

export default function HeroSearch() {
  const router = useRouter();

  function navigate(purpose: string, type: string, location: string) {
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (location) params.set('area', location);
    router.push(`/properties/${purpose}?${params.toString()}`);
  }

  return (
    <div>
      {/* Search row — purpose + type + location, no separate button */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Purpose */}
        <div className="relative sm:w-36">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">🏠</span>
          <select
            defaultValue="sale"
            id="hs-purpose"
            className="w-full pl-10 pr-4 py-3.5 rounded-xl text-gray-700 text-sm bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent appearance-none font-semibold"
          >
            <option value="sale">Buy</option>
            <option value="rent">Rent</option>
          </select>
        </div>

        {/* Type */}
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">🏷️</span>
          <select
            id="hs-type"
            className="w-full pl-10 pr-4 py-3.5 rounded-xl text-gray-700 text-sm bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent appearance-none"
          >
            <option value="">All Property Types</option>
            {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Location + Search trigger */}
        <div className="relative flex-1 flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">📍</span>
            <input
              id="hs-location"
              type="text"
              placeholder="Area, city or district..."
              className="w-full pl-10 pr-4 py-3.5 rounded-xl text-gray-700 text-sm bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-transparent"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const purpose = (document.getElementById('hs-purpose') as HTMLSelectElement)?.value || 'sale';
                  const type = (document.getElementById('hs-type') as HTMLSelectElement)?.value || '';
                  navigate(purpose, type, (e.target as HTMLInputElement).value);
                }
              }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              const purpose = (document.getElementById('hs-purpose') as HTMLSelectElement)?.value || 'sale';
              const type = (document.getElementById('hs-type') as HTMLSelectElement)?.value || '';
              const location = (document.getElementById('hs-location') as HTMLInputElement)?.value || '';
              navigate(purpose, type, location);
            }}
            className="bg-green-600 hover:bg-green-700 active:scale-95 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-green-200 flex items-center gap-2 whitespace-nowrap"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </button>
        </div>
      </div>
    </div>
  );
}
