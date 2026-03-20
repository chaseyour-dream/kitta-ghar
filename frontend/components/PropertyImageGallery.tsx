'use client';

import { useState, useEffect, useCallback } from 'react';
import { PropertyImage } from '@/lib/api';

interface MediaItem {
  id: number;
  image: string | null;
  video: string | null;
  order: number;
}

interface Props {
  mainImage: string | null;
  extraImages: PropertyImage[];
  title: string;
  propertyType: string;
  isExclusive: boolean;
  isRent: boolean;
  negotiable: boolean;
}

const TYPE_ICON: Record<string, string> = {
  Land: '🌿', Flat: '🏢', Apartment: '🏬',
  'Commercial Property': '🏪', House: '🏠', 'Residential Property': '🏡',
};

export default function PropertyImageGallery({
  mainImage, extraImages, title, propertyType, isExclusive, isRent, negotiable,
}: Props) {
  const allMedia: MediaItem[] = [
    ...(mainImage ? [{ id: 0, image: mainImage, video: null, order: -1 }] : []),
    ...extraImages,
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const active = allMedia[activeIdx] ?? null;
  const isVideo = !!active?.video;

  const closeLightbox = useCallback(() => setLightbox(false), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') setActiveIdx(i => Math.min(i + 1, allMedia.length - 1));
      if (e.key === 'ArrowLeft') setActiveIdx(i => Math.max(i - 1, 0));
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [lightbox, closeLightbox, allMedia.length]);

  return (
    <>
      <div className="space-y-2">
        {/* Main display */}
        <div
          className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 h-72 md:h-96 shadow-sm ${!isVideo ? 'cursor-zoom-in' : ''}`}
          onClick={() => !isVideo && active && setLightbox(true)}
        >
          {active ? (
            isVideo ? (
              <video
                src={active.video!}
                controls
                className="w-full h-full object-contain bg-black"
              />
            ) : (
              <img src={active.image!} alt={title} className="w-full h-full object-cover transition-opacity duration-200" />
            )
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
              <span className="text-8xl mb-3">{TYPE_ICON[propertyType] ?? '🏠'}</span>
              <span className="text-gray-400 font-medium">{propertyType}</span>
            </div>
          )}

          <div className="absolute top-4 left-4 flex gap-2">
            {isExclusive && (
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">⭐ Exclusive</span>
            )}
            <span className="bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-3 py-1.5 rounded-full shadow">
              {isRent ? 'For Rent' : 'For Sale'}
            </span>
          </div>
          {negotiable && (
            <div className="absolute top-4 right-4">
              <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg">Negotiable</span>
            </div>
          )}
          {active && !isVideo && (
            <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm pointer-events-none">
              🔍 Click to expand
            </div>
          )}
        </div>

        {/* Thumbnail strip */}
        {allMedia.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {allMedia.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIdx(idx)}
                className={`relative flex-shrink-0 w-24 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  activeIdx === idx ? 'border-red-500 ring-2 ring-red-300' : 'border-gray-100 hover:border-red-400'
                }`}
              >
                {item.video ? (
                  <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                    <span className="text-2xl">▶️</span>
                  </div>
                ) : (
                  <img src={item.image!} alt="thumb" className="w-full h-full object-cover" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox (images only) */}
      {lightbox && active && !isVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={closeLightbox}>
          <button className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center text-xl transition-colors" onClick={closeLightbox}>✕</button>

          {/* Prev/Next */}
          {activeIdx > 0 && (
            <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center text-xl"
              onClick={e => { e.stopPropagation(); setActiveIdx(i => i - 1); }}>‹</button>
          )}
          {activeIdx < allMedia.length - 1 && (
            <button className="absolute right-16 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/20 rounded-full w-10 h-10 flex items-center justify-center text-xl"
              onClick={e => { e.stopPropagation(); setActiveIdx(i => i + 1); }}>›</button>
          )}

          <img src={active.image!} alt={title} className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl" onClick={e => e.stopPropagation()} />

          {/* Lightbox thumbnails */}
          {allMedia.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 overflow-x-auto max-w-[90vw] px-2" onClick={e => e.stopPropagation()}>
              {allMedia.map((item, idx) => (
                <button key={item.id} onClick={() => setActiveIdx(idx)}
                  className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeIdx === idx ? 'border-white ring-2 ring-white/50' : 'border-white/30 hover:border-white'}`}>
                  {item.video
                    ? <div className="w-full h-full bg-slate-700 flex items-center justify-center text-sm">▶️</div>
                    : <img src={item.image!} alt="thumb" className="w-full h-full object-cover" />
                  }
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
