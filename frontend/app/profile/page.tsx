'use client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { useWishlist } from '@/hooks/useWishlist';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

interface Submission {
  property_id: string;
  title: string;
  status: string;
  date_posted: string;
  property_type: string;
}

const STATUS_STYLE: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

export default function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, token, ready, logout } = useAuth();
  const { items: wishlist, remove } = useWishlist();
  const [tab, setTab] = useState<'wishlist' | 'submissions'>(
    (searchParams.get('tab') as 'wishlist' | 'submissions') || 'wishlist'
  );
  const [submissions, setSubmissions] = useState<{ sale: Submission[]; rent: Submission[] } | null>(null);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [soldIds, setSoldIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (ready && !user) router.push('/login?redirect=/profile');
  }, [ready, user, router]);

  // Fetch sold IDs to hide from wishlist
  useEffect(() => {
    fetch(`${API_BASE}/sold-properties/`)
      .then(r => r.json())
      .then((data: { property_id: string }[]) => setSoldIds(new Set(data.map(p => p.property_id))))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (tab === 'submissions' && token && !submissions) {
      setLoadingSubs(true);
      fetch(`${API_BASE}/my-submissions/`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(r => {
          if (r.status === 401) {
            localStorage.removeItem('auth_token');
            localStorage.removeItem('auth_user');
            router.push('/login?redirect=/profile');
            return null;
          }
          return r.json();
        })
        .then(data => { if (data) { setSubmissions(data); } setLoadingSubs(false); })
        .catch(() => setLoadingSubs(false));
    }
  }, [tab, token, submissions]);

  if (!ready || !user) return null;

  const visibleWishlist = wishlist.filter(item => !soldIds.has(item.property_id));

  const allSubmissions = [
    ...(submissions?.sale || []).map(s => ({ ...s, purpose: 'sale' })),
    ...(submissions?.rent || []).map(s => ({ ...s, purpose: 'rent' })),
  ].sort((a, b) => new Date(b.date_posted).getTime() - new Date(a.date_posted).getTime());

  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-14 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center text-white text-2xl font-black flex-shrink-0">
              {initials}
            </div>
            <div>
              <h1 className="text-2xl font-extrabold">{user.name}</h1>
              <p className="text-slate-400 text-sm mt-0.5">{user.email}</p>
            </div>
            <button onClick={() => { logout(); router.push('/'); }}
              className="ml-auto flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-white/20 text-white/70 rounded-xl hover:bg-white/10 transition-colors">
              🚪 Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-2xl p-1.5 border border-gray-100 shadow-sm mb-8 w-fit">
          {([
            { key: 'wishlist', label: '❤️ Wishlist', count: visibleWishlist.length },
            { key: 'submissions', label: '🏠 My Submissions', count: null },
          ] as const).map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${tab === t.key ? 'bg-green-600 text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>
              {t.label}
              {t.count !== null && t.count > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${tab === t.key ? 'bg-white/20 text-white' : 'bg-red-100 text-red-600'}`}>
                  {t.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Wishlist tab */}
        {tab === 'wishlist' && (
          visibleWishlist.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-6xl mb-4">💔</div>
              <p className="font-medium text-gray-500">No saved properties yet</p>
              <p className="text-sm mt-1">Tap the ❤️ on any property to save it here</p>
              <Link href="/properties/sale" className="mt-6 inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors text-sm">
                Browse Properties
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleWishlist.map(item => {
                const price = item.purpose === 'rent' && item.rent_per_month
                  ? `Rs. ${item.rent_per_month}/mo`
                  : `Rs. ${item.price}`;
                return (
                  <div key={item.property_id} className="relative group">
                    {/* Remove button */}
                    <button
                      onClick={() => remove(item.property_id)}
                      className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-red-500 flex items-center justify-center shadow-md hover:bg-red-600 transition-colors"
                      aria-label="Remove from wishlist"
                    >
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                    <Link href={`/properties/${item.purpose}/${item.property_id}`}
                      className="block relative rounded-2xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.18)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-all duration-400 hover:-translate-y-2 aspect-[3/4]">
                      {item.image ? (
                        <img src={item.image} alt={item.title}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                          <span className="text-7xl opacity-20">🏠</span>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-black/20" />
                      <div className="absolute top-3 left-3">
                        <span className="bg-white/95 backdrop-blur-sm text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-md">
                          {item.purpose === 'rent' ? 'For Rent' : 'For Sale'}
                        </span>
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-20 pb-4 px-4">
                        <h3 className="font-bold text-white text-sm leading-snug line-clamp-2 mb-1.5">{item.title}</h3>
                        <div className="flex items-center gap-1 text-white/65 text-xs mb-2">
                          <svg className="w-3 h-3 flex-shrink-0 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                          </svg>
                          <span className="truncate">{item.area}, {item.city}</span>
                        </div>
                        <span className="text-orange-400 font-extrabold text-base">{price}</span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          )
        )}

        {/* Submissions tab */}
        {tab === 'submissions' && (
          loadingSubs ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-4xl mb-3 animate-spin">⏳</div>
              <p>Loading submissions…</p>
            </div>
          ) : allSubmissions.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-6xl mb-4">🏠</div>
              <p className="font-medium text-gray-500">No submissions yet</p>
              <Link href="/post-property" className="mt-6 inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transition-colors text-sm">
                + Post a Property
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {allSubmissions.map(s => (
                <div key={s.property_id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-xl flex-shrink-0">🏠</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 text-sm truncate">{s.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {s.property_type} · {s.purpose === 'rent' ? 'For Rent' : 'For Sale'} · {new Date(s.date_posted).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${STATUS_STYLE[s.status] || 'bg-gray-100 text-gray-600'}`}>
                      {s.status}
                    </span>
                    {s.status === 'approved' && (
                      <Link href={`/properties/${s.purpose}/${s.property_id}`}
                        className="text-xs text-green-600 hover:underline font-medium">
                        View →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </main>
  );
}
