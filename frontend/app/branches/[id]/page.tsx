import { getBranch, getSaleProperties, getRentProperties, Branch } from '@/lib/api';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BranchPropertiesClient from '@/app/branches/[id]/BranchPropertiesClient';

interface Props {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ purpose?: string; type?: string; search?: string }>;
}

// City/district → Unsplash hero image
const CITY_IMAGES: Record<string, string> = {
  kathmandu:  'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1600&q=80',
  lalitpur:   'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1600&q=80',
  bhaktapur:  'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1600&q=80',
  pokhara:    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80',
  chitwan:    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
  butwal:     'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
  biratnagar: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80',
  kaski:      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1600&q=80',
};

function getHeroImage(branch: Branch) {
  const key = (branch.district || branch.city).toLowerCase().split(' ')[0];
  return CITY_IMAGES[key] || 'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=1600&q=80';
}

export default async function BranchDetailPage({ params, searchParams }: Props) {
  const { id } = await params;
  const { purpose = 'sale', type = '', search = '' } = await searchParams;
  const resolvedPurpose = purpose === 'rent' ? 'rent' : 'sale';

  const branch: Branch | null = await getBranch(Number(id));
  if (!branch) notFound();

  // Filter by district (preferred) or city
  const filterKey = branch.district || branch.city;
  const filterParams: Record<string, string> = { district: filterKey };
  if (type) filterParams.type = type;

  const [saleProps, rentProps] = await Promise.all([
    getSaleProperties(filterParams),
    getRentProperties(filterParams),
  ]);

  const allSale = saleProps;
  const allRent = rentProps;
  const heroImg = getHeroImage(branch);

  return (
    <main className="min-h-screen bg-gray-50">

      {/* ── HERO — full-width city image with branch info overlay ── */}
      <section className="relative h-80 md:h-[420px] flex items-end overflow-hidden">
        <img
          src={heroImg}
          alt={branch.city}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/50 text-xs mb-3">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/branches" className="hover:text-white transition-colors">Branches</Link>
            <span>/</span>
            <span className="text-white">{branch.name}</span>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-4xl font-extrabold text-white">{branch.name}</h1>
                {branch.is_main && (
                  <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">Head Office</span>
                )}
              </div>
              {branch.address && (
                <p className="text-white/70 text-sm mb-4 max-w-xl">{branch.address}</p>
              )}

              {/* Contact row — matches image layout */}
              <div className="flex flex-wrap gap-x-10 gap-y-3">
                {branch.phone && (
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider">Phone</p>
                    <a href={`tel:${branch.phone}`} className="text-white font-semibold text-sm hover:text-green-300 transition-colors">{branch.phone}</a>
                  </div>
                )}
                {branch.email && (
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider">Email</p>
                    <a href={`mailto:${branch.email}`} className="text-white font-semibold text-sm hover:text-green-300 transition-colors">{branch.email}</a>
                  </div>
                )}
                {branch.district && (
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider">District</p>
                    <span className="text-white font-semibold text-sm">{branch.district}</span>
                  </div>
                )}
              </div>

              {branch.map_url && (
                <a href={branch.map_url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-green-300 hover:text-white transition-colors">
                  View on Map →
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROPERTIES WITH SIDEBAR FILTER ── */}
      <BranchPropertiesClient
        branchId={Number(id)}
        branchCity={branch.city}
        branchDistrict={branch.district || branch.city}
        initialSaleProps={allSale}
        initialRentProps={allRent}
        initialPurpose={resolvedPurpose}
        initialType={type}
        initialSearch={search}
      />
    </main>
  );
}
