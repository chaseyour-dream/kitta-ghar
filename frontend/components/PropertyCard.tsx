'use client';
import Link from 'next/link';
import { Property } from '@/lib/api';
import { useWishlist } from '@/hooks/useWishlist';

interface Props {
  property: Property;
  purpose: 'sale' | 'rent';
  variant?: 'default' | 'exclusive';
}

const TYPE_ICON: Record<string, string> = {
  'Land': '🌿', 'Flat': '🏢', 'Apartment': '🏬',
  'Commercial Property': '🏪', 'Residential Property': '🏡', 'House': '🏠',
};

function HeartButton({ property, purpose }: { property: Property; purpose: 'sale' | 'rent' }) {
  const { toggle, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(property.property_id);

  return (
    <button
      onClick={e => {
        e.preventDefault();
        e.stopPropagation();
        toggle({
          property_id: property.property_id,
          title: property.title,
          price: property.price,
          area: property.area,
          city: property.city,
          image: property.image,
          purpose,
          property_type: property.property_type,
          rent_per_month: property.rent_per_month,
        });
      }}
      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-md"
      style={{ background: wishlisted ? '#ef4444' : 'rgba(255,255,255,0.92)' }}
      aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <svg className="w-4 h-4" fill={wishlisted ? 'white' : 'none'} stroke={wishlisted ? 'none' : '#6b7280'} strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    </button>
  );
}

export default function PropertyCard({ property, purpose, variant = 'default' }: Props) {
  const href = `/properties/${purpose}/${property.property_id}`;
  const icon = TYPE_ICON[property.property_type] ?? '🏠';
  const price = purpose === 'rent' && property.rent_per_month
    ? `Rs. ${property.rent_per_month}`
    : `Rs. ${property.price}`;

  if (variant === 'exclusive') {
    return (
      <div className="relative">
        <HeartButton property={property} purpose={purpose} />
        <Link href={href} className="group block relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.18)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-all duration-400 hover:-translate-y-2 aspect-[3/4]">
          {property.image ? (
            <img src={property.image} alt={property.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-107 transition-transform duration-600" />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
              <span className="text-7xl opacity-20">{icon}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black/20" />
          <div className="absolute top-3 left-3">
            <span className="bg-white/95 backdrop-blur-sm text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
              {purpose === 'rent' ? 'For Rent' : 'For Sale'}
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-20 pb-5 px-5">
            <h3 className="font-bold text-white text-base leading-snug line-clamp-2 mb-2">{property.title}</h3>
            <div className="flex items-center gap-1.5 text-white/65 text-xs mb-3">
              <svg className="w-3 h-3 flex-shrink-0 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
              </svg>
              <span className="truncate">{property.area}, {property.city}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-orange-400 font-extrabold text-lg">{price}</span>
              {property.property_area && (
                <span className="text-white/55 text-xs bg-white/10 px-2 py-0.5 rounded-md">{property.property_area}</span>
              )}
            </div>
          </div>
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
            </svg>
            {property.views}
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div className="relative">
      <HeartButton property={property} purpose={purpose} />
      <Link href={href} className="group block relative rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.12)] hover:shadow-[0_16px_50px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1.5 aspect-[4/3]">
        {property.image ? (
          <img src={property.image} alt={property.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
            <span className="text-7xl opacity-20">{icon}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black/20" />
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs px-2.5 py-1.5 rounded-lg">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
          </svg>
          {property.views}
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent pt-16 pb-4 px-4">
          <h3 className="font-bold text-white text-sm leading-snug line-clamp-2 mb-1.5">{property.title}</h3>
          <div className="flex items-center gap-1.5 text-white/65 text-xs mb-2.5">
            <svg className="w-3 h-3 flex-shrink-0 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
            </svg>
            <span className="truncate">{property.area}, {property.city}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-orange-400 font-extrabold text-base">{price}</span>
            {property.property_area && (
              <span className="text-white/55 text-xs bg-white/10 px-2 py-0.5 rounded-md">{property.property_area}</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
