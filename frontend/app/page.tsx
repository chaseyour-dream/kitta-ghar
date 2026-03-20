import Link from 'next/link';
import { getSaleProperties, getRentProperties, getReviews, getFAQs, getHero, getServices, getWhyChooseUs, getWhyChooseStats, Property, Service, WhyChooseItem, WhyChooseStat } from '@/lib/api';
import PropertyCard from '@/components/PropertyCard';
import ReviewsSection from '@/components/ReviewsSection';
import FAQSection from '@/components/FAQSection';
import ScrollReveal from '@/components/ScrollReveal';
import HeroSearchInline from '@/components/HeroSearchInline';
import CountUp from '@/components/CountUp';

export default async function Home() {
  const [saleProps, rentProps, reviews, faqs, hero, services, whyItems, whyStats] = await Promise.all([
    getSaleProperties(),
    getRentProperties(),
    getReviews(),
    getFAQs(),
    getHero('home'),
    getServices(),
    getWhyChooseUs(),
    getWhyChooseStats(),
  ]);

  const exclusiveAll = [
    ...saleProps.filter((p: Property) => p.is_exclusive),
    ...rentProps.filter((p: Property) => p.is_exclusive),
  ].slice(0, 6);
  const featuredSale = saleProps.slice(0, 6);

  return (
    <main className="overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative flex flex-col justify-center overflow-hidden -mt-16" style={{ minHeight: '100vh' }}>
        {/* BG */}
        {hero?.image
          ? (
            <div className="absolute inset-0" style={{ background: '#0f172a' }}>
              <img
                src={hero.image}
                alt="Hero"
                className="w-full h-full"
                style={{ objectFit: 'cover', objectPosition: 'center center', display: 'block' }}
              />
            </div>
          )
          : <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700" />
        }
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/60" />

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
          <h1 className="opacity-0 animate-fade-up text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 drop-shadow-lg">
            {hero?.title || 'Find Your Amazing'}
            {!hero?.title && <br />}
            <span>{hero?.subtitle || 'Dream Property'}</span>
          </h1>
          {/* ── SEARCH BAR ── */}
          <HeroSearchInline />
        </div>
      </section>

      {/* ── EXCLUSIVE PROPERTIES ─────────────────────────────── */}
      {exclusiveAll.length > 0 && (
        <section className="py-20 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal className="relative text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold"><span className="text-slate-900">Exclusive</span> <span className="text-orange-500">Properties</span></h2>
              <Link href="/properties/sale?exclusive=true"
                className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-sm font-semibold bg-red-600 text-white px-5 py-2.5 rounded-full hover:bg-red-700 transition-all shadow-md">
                View All →
              </Link>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {exclusiveAll.map((p: Property, i: number) => (
                <ScrollReveal key={p.property_id} delay={i * 100}>
                  <PropertyCard property={p} purpose={p.rent_per_month !== undefined ? 'rent' : 'sale'} variant="exclusive" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── LATEST FOR SALE ──────────────────────────────────── */}
      {featuredSale.length > 0 && (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal className="relative text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-extrabold"><span className="text-slate-900">Latest</span> <span className="text-orange-500">Properties</span></h2>
              <Link href="/properties/sale"
                className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-sm font-semibold bg-red-600 text-white px-5 py-2.5 rounded-full hover:bg-red-700 transition-all shadow-md">
                View All →
              </Link>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredSale.map((p: Property, i: number) => (
                <ScrollReveal key={p.property_id} delay={i * 100}>
                  <PropertyCard property={p} purpose="sale" />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── WHY CHOOSE US ────────────────────────────────────── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">Why Choose Lalpurja Nepal?</h2>
            <p className="text-slate-400 max-w-xl mx-auto">Simple, transparent, and trustworthy property transactions.</p>
          </ScrollReveal>

          {whyItems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {whyItems.map((f: WhyChooseItem, i: number) => (
                <ScrollReveal key={f.id} delay={i * 120}>
                  <div className="group bg-white rounded-2xl p-7 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">
                    <div className="w-14 h-14 mb-5 bg-orange-50 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-orange-100 transition-colors">
                      {f.icon}
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{f.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )}

          {/* Stats row */}
          {whyStats.length > 0 && (
            <ScrollReveal className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
              {whyStats.map((s: WhyChooseStat) => (
                <div key={s.id} className="text-center bg-white/5 rounded-2xl py-5 border border-white/10">
                  <div className="text-3xl font-black text-orange-400 mb-1">
                    <CountUp value={s.value} />
                  </div>
                  <div className="text-slate-400 text-xs uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* ── OUR SERVICES ─────────────────────────────────────── */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <ScrollReveal className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold"><span className="text-slate-900">Our</span> <span className="text-orange-500">Services</span></h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.slice(0, 8).map((s: Service, i: number) => (
              <ScrollReveal key={s.id} delay={i * 70}>
                <div className="group bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-green-200 hover:-translate-y-1 transition-all h-full flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center text-4xl mb-4 group-hover:bg-green-100 transition-colors">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1.5 text-sm group-hover:text-green-700 transition-colors">{s.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed flex-1 line-clamp-3">{s.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 text-sm font-semibold bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-all shadow-md">
              View All Services →
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────── */}
      <ReviewsSection reviews={reviews} />

      {/* ── READY TO BUILD ───────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute top-0 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400/30 to-transparent" />
        <ScrollReveal className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-400/10 border border-orange-400/20 px-4 py-1.5 rounded-full mb-6">Build With Us</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-5 leading-tight">
            Ready to Find Your<br /><span className="text-orange-400">Dream Property?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10">
            From land selection to construction guidance — our team is with you every step of the way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="group bg-orange-500 hover:bg-orange-600 text-white font-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-orange-500/30 hover:-translate-y-1 flex items-center justify-center gap-2">
              Talk to Our Team
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link href="/properties/sale?type=Land"
              className="group border-2 border-white/20 text-white font-bold px-10 py-4 rounded-full hover:bg-white/10 hover:border-white/40 transition-all flex items-center justify-center gap-2">
              Browse Land
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <FAQSection faqs={faqs} />
    </main>
  );
}
