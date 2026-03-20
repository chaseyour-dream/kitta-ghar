import { getServices, Service } from '@/lib/api';
import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-orange-400">Our Services</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our <span className="text-orange-400">Services</span></h1>
          <p className="text-slate-300 max-w-2xl text-lg">
            Everything you need for a smooth property transaction — all under one roof.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 60}>
                <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:border-orange-200 hover:-translate-y-1 transition-all h-full flex flex-col">
                  <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-orange-100 transition-colors">
                    {s.icon}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors text-base">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">{s.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <ScrollReveal className="relative z-10 max-w-3xl mx-auto px-4 text-center text-white">
          <div className="text-5xl mb-6">🏠</div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Ready to get started?</h2>
          <p className="text-slate-300 mb-8 text-lg max-w-xl mx-auto">
            Our team is here to guide you through every step of your property journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact"
              className="bg-orange-500 text-white font-bold px-8 py-4 rounded-full hover:bg-orange-600 transition-all shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2">
              Contact Us →
            </Link>
            <Link href="/properties/sale"
              className="border-2 border-white/40 text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 hover:border-white transition-all flex items-center justify-center gap-2">
              Browse Properties
            </Link>
          </div>
        </ScrollReveal>
      </section>

    </main>
  );
}
