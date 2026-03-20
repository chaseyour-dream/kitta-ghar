import { getBranches, Branch } from '@/lib/api';
import Link from 'next/link';

export default async function BranchesPage() {
  const branches = await getBranches();

  return (
    <main className="min-h-screen bg-white">
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span>/</span>
            <span className="text-orange-400">Our Branches</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our <span className="text-orange-400">Branches</span></h1>
          <p className="text-slate-300 max-w-xl text-lg">Find a Lalpurja Nepal office near you.</p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {branches.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-6xl mb-4">📍</div>
              <p>Branch information will appear here once added from the admin panel.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {branches.map((branch: Branch) => (
                <div key={branch.id}
                  className={`rounded-2xl border shadow-sm hover:shadow-lg transition-all flex flex-col overflow-hidden ${branch.is_main ? 'border-orange-200' : 'border-gray-100'}`}>

                  {/* Card header */}
                  <div className={`p-6 flex-1 ${branch.is_main ? 'bg-orange-50' : 'bg-white'}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-gray-900 text-lg">{branch.name}</h3>
                        <p className="text-slate-700 text-sm font-medium">{branch.city}</p>
                        {branch.district && (
                          <p className="text-gray-400 text-xs mt-0.5">{branch.district} District</p>
                        )}
                      </div>
                      {branch.is_main && (
                        <span className="bg-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">Main Office</span>
                      )}
                    </div>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start gap-2">
                        <span className="mt-0.5">📍</span>
                        <span>{branch.address}</span>
                      </div>
                      {branch.phone && (
                        <div className="flex items-center gap-2">
                          <span>📞</span>
                          <a href={`tel:${branch.phone}`} className="hover:text-orange-600">{branch.phone}</a>
                        </div>
                      )}
                      {branch.email && (
                        <div className="flex items-center gap-2">
                          <span>✉️</span>
                          <a href={`mailto:${branch.email}`} className="hover:text-orange-600 break-all">{branch.email}</a>
                        </div>
                      )}
                    </div>
                    {branch.map_url && (
                      <a href={branch.map_url} target="_blank" rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:underline">
                        View on Map →
                      </a>
                    )}
                  </div>

                  {/* Browse Properties button → branch detail page */}
                  <div className="border-t border-gray-100 bg-white px-6 py-4">
                    <Link
                      href={`/branches/${branch.id}`}
                      className="flex items-center justify-between w-full group"
                    >
                      <div>
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-0.5">Browse Properties</p>
                        <p className="text-sm font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                          Properties in {branch.district || branch.city}
                        </p>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-500 transition-colors flex-shrink-0">
                        <svg className="w-4 h-4 text-orange-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
