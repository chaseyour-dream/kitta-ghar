import { getAbout, getServices, Service } from '@/lib/api';
import Link from 'next/link';

const FALLBACK_SERVICES = [
  { id: 0, title: 'Property Listings', icon: '🏠', order: 0, description: 'Lalpurja Nepal assists property owners in listing their properties for sale or rent on various platforms, ensuring maximum exposure to potential buyers or tenants.' },
  { id: 1, title: 'Mortgage / Loan Support', icon: '🏦', order: 1, description: 'At Lalpurja Nepal, we assist you in finding suitable mortgage options, helping you navigate the complex process of securing financing for your property.' },
  { id: 2, title: 'Property Marketing', icon: '📸', order: 2, description: 'Our team creates effective marketing strategies to promote properties, including professional photography, virtual tours, and online advertising.' },
  { id: 3, title: 'Buyer/Tenant Representation', icon: '🤝', order: 3, description: 'Lalpurja Nepal helps buyers and tenants find the perfect properties based on their preferences, budget, and requirements.' },
  { id: 4, title: 'Seller/Landlord Representation', icon: '🏷️', order: 4, description: 'We work with sellers and landlords to accurately price properties, negotiate offers, and manage the sales or rental process.' },
  { id: 5, title: 'Market Analysis', icon: '📊', order: 5, description: "Benefit from Lalpurja Nepal's insights into current market trends, aiding you in making informed decisions about pricing, timing, and property strategy." },
  { id: 6, title: 'Property Valuation', icon: '💎', order: 6, description: 'We offer expert property valuation services, determining the market value based on factors such as location, condition, and comparable sales.' },
  { id: 7, title: 'Negotiation', icon: '🤜', order: 7, description: "Our team acts as intermediaries during negotiations, ensuring favorable terms for clients, whether you're a buyer, seller, landlord, or tenant." },
  { id: 8, title: 'Paperwork & Documentation', icon: '📋', order: 8, description: 'We handle the intricate paperwork involved in real estate transactions, ensuring all legal and regulatory requirements are met seamlessly.' },
  { id: 9, title: 'Property Tours', icon: '🚗', order: 9, description: "We arrange property viewings, providing valuable insights into each property's unique features and benefits." },
  { id: 10, title: 'Market Insights', icon: '📈', order: 10, description: "Stay informed with Lalpurja Nepal's local real estate market insights, guiding your strategic decisions about buying, selling, or renting." },
  { id: 11, title: 'Contract Guidance', icon: '📝', order: 11, description: 'Count on us to guide you through complex contracts and agreements, ensuring complete understanding and compliance with all terms.' },
  { id: 12, title: 'Property Management', icon: '🔑', order: 12, description: 'Our comprehensive services extend to property management, covering rent collection, maintenance coordination, and tenant communication.' },
  { id: 13, title: 'Investment Advice', icon: '💡', order: 13, description: 'Our expert team offers valuable guidance on real estate investment strategies, identifying potential opportunities tailored to your goals.' },
];

export default async function AboutPage() {
  const [about, fetchedServices] = await Promise.all([getAbout(), getServices()]);
  const services: Service[] = fetchedServices.length > 0 ? fetchedServices : FALLBACK_SERVICES;

  return (
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-orange-400">About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About <span className="text-orange-400">Lalpurja Nepal</span></h1>
          <p className="text-slate-300 max-w-2xl text-lg">
            Nepal&apos;s trusted real estate partner — connecting people with their dream properties across all 77 districts.
          </p>
        </div>
      </section>

      {/* About intro — from backend */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white border border-gray-100 h-96 flex items-center justify-center p-4">
              {about?.image
                ? <img src={about.image} alt="About Lalpurja" className="w-full h-full object-contain" />
                : <div className="w-full h-full flex items-center justify-center text-8xl opacity-20">🏠</div>
              }
            </div>
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
                {about?.heading || 'Who We Are'}
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg text-justify">
                {about?.description || 'Lalpurja Nepal is a leading real estate company dedicated to helping people buy, sell, and rent properties across Nepal. With years of experience and a team of dedicated professionals, we make property transactions simple, transparent, and trustworthy.'}
              </p>
              <div className="flex gap-4 mt-8">
                <Link href="/team" className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">
                  Meet Our Team
                </Link>
                <Link href="/contact" className="border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:border-green-300 hover:text-green-700 transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services — from backend (with fallback) */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Our Services</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Everything you need for a smooth property transaction — all under one roof.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((s) => (
              <div key={s.id}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 hover:-translate-y-1 transition-all group">
                {s.icon && <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-2xl mb-3 group-hover:bg-orange-100 transition-colors">{s.icon}</div>}
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
