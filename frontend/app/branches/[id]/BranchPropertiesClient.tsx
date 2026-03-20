'use client';

import { useState, useMemo } from 'react';
import PropertyCard from '@/components/PropertyCard';
import { Property } from '@/lib/api';

const PROPERTY_TYPES = ['House', 'Land', 'Flat', 'Apartment', 'Commercial Property', 'Residential Property'];

interface Props {
  branchId: number;
  branchCity: string;
  branchDistrict: string;
  initialSaleProps: Property[];
  initialRentProps: Property[];
  initialPurpose: string;
  initialType: string;
  initialSearch: string;
}

export default function BranchPropertiesClient({
  branchCity,
  branchDistrict,
  initialSaleProps,
  initialRentProps,
  initialPurpose,
  initialType,
  initialSearch,
}: Props) {
  const [purpose, setPurpose] = useState<'sale' | 'rent'>(initialPurpose === 'rent' ? 'rent' : 'sale');
  const [type, setType] = useState(initialType);
  const [search, setSearch] = useState(initialSearch);

  const baseProps = purpose === 'sale' ? initialSaleProps : initialRentProps;

  const filtered = useMemo(() => {
    let props = baseProps;
    if (type) props = props.filter(p => p.property_type === type);
    if (search) {
      const q = search.toLowerCase();
      props = props.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.area.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.property_id.toLowerCase().includes(q)
      );
    }
    return props;
  }, [baseProps, type, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ── SIDEBAR FILTER ── */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-20">
            <h3 className="font-bold text-gray-900 text-base mb-4">Filter Properties</h3>

            {/* Property Status */}
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Property Status</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPurpose('sale')}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${purpose === 'sale' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
                  For Sale
                </button>
                <button
                  onClick={() => setPurpose('rent')}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold border transition-all ${purpose === 'rent' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
                  Rent
                </button>
              </div>
            </div>

            {/* Property Type */}
            <div className="mb-5">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Property Type</p>
              <div className="space-y-1.5">
                <button
                  onClick={() => setType('')}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${type === '' ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                  All Types
                </button>
                {PROPERTY_TYPES.map(t => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${type === t ? 'bg-green-50 text-green-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* District info */}
            <div className="pt-4 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Showing properties in</p>
              <p className="text-sm font-bold text-green-700">{branchDistrict} District</p>
              <p className="text-xs text-gray-400 mt-0.5">{branchCity}</p>
            </div>

            {/* Reset */}
            {(type || search) && (
              <button
                onClick={() => { setType(''); setSearch(''); }}
                className="mt-4 w-full text-sm text-gray-500 hover:text-red-500 transition-colors text-center">
                Clear Filters
              </button>
            )}
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <div className="flex-1 min-w-0">
          {/* Search bar + count */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
              <input
                type="text"
                placeholder="Search property by address, name or ID"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-300"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 whitespace-nowrap">
              <span className="font-semibold text-gray-900">{filtered.length}</span> properties found
            </div>
          </div>

          {/* Browse Properties header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-extrabold text-gray-900">Browse Properties</h2>
            <div className="flex gap-2 text-xs text-gray-400">
              <span>{initialSaleProps.length} for sale</span>
              <span>·</span>
              <span>{initialRentProps.length} for rent</span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <div className="text-5xl mb-4">🏠</div>
              <h3 className="text-base font-semibold text-gray-700 mb-2">No properties found</h3>
              <p className="text-gray-400 text-sm mb-4">Try adjusting your filters.</p>
              <button
                onClick={() => { setType(''); setSearch(''); }}
                className="text-sm text-green-700 font-semibold hover:underline">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((p: Property) => (
                <PropertyCard key={p.property_id} property={p} purpose={purpose} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
