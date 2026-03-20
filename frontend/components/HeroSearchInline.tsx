'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PROPERTY_TYPES = ['House', 'Land', 'Flat', 'Apartment', 'Commercial Property', 'Residential Property'];

export default function HeroSearchInline() {
  const router = useRouter();
  const [purpose, setPurpose] = useState<'sale' | 'rent'>('sale');
  const [type, setType] = useState('');
  const [location, setLocation] = useState('');

  function search() {
    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (location.trim()) {
      // Pass as both 'area' and 'district' — the backend filters on area (icontains)
      // and the properties listing page uses 'area' param
      params.set('area', location.trim());
    }
    router.push(`/properties/${purpose}?${params.toString()}`);
  }

  return (
    <div className="opacity-0 animate-fade-up delay-200 w-full max-w-3xl mx-auto mt-8">
      {/* Buy / Rent tabs */}
      <div className="flex">
        {(['sale', 'rent'] as const).map(p => (
          <button
            key={p}
            onClick={() => setPurpose(p)}
            className={`px-7 py-2.5 text-sm font-bold rounded-t-lg transition-colors ${
              purpose === p
                ? 'bg-white text-gray-900'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            {p === 'sale' ? 'Buy' : 'Rent'}
          </button>
        ))}
      </div>

      {/* Search bar */}
      <div className="bg-white flex flex-col sm:flex-row shadow-2xl rounded-b-xl rounded-tr-xl overflow-hidden">
        {/* Property type */}
        <div className="flex-1 border-b sm:border-b-0 sm:border-r border-gray-200 relative">
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full h-full px-5 py-4 text-sm text-gray-600 bg-transparent focus:outline-none appearance-none cursor-pointer pr-8"
          >
            <option value="">All Property Types</option>
            {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {/* chevron */}
          <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Location */}
        <div className="flex-1 border-b sm:border-b-0 sm:border-r border-gray-200">
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && search()}
            placeholder="Area, city or district..."
            className="w-full h-full px-5 py-4 text-sm text-gray-700 bg-transparent focus:outline-none placeholder-gray-400"
          />
        </div>

        {/* Search button */}
        <button
          onClick={search}
          className="bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold px-8 py-4 text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search
        </button>
      </div>
    </div>
  );
}
