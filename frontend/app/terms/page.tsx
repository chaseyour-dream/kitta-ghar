import { getTermsSections, TermsSection } from '@/lib/api';
import Link from 'next/link';

const CARD_STYLES: Record<string, { gradient: string; badge: string; icon: string; accent: string; numBg: string }> = {
  government: {
    gradient: 'from-slate-900 via-slate-800 to-slate-900',
    badge: 'bg-amber-400/20 text-amber-300 border border-amber-400/30',
    icon: '🏛️',
    accent: 'text-amber-400',
    numBg: 'bg-amber-400/10 text-amber-400 border border-amber-400/20',
  },
  company: {
    gradient: 'from-green-900 via-green-800 to-slate-900',
    badge: 'bg-green-400/20 text-green-300 border border-green-400/30',
    icon: '🏢',
    accent: 'text-green-400',
    numBg: 'bg-green-400/10 text-green-400 border border-green-400/20',
  },
};

function TermsCard({ section }: { section: TermsSection }) {
  const style = CARD_STYLES[section.category] ?? CARD_STYLES.company;
  return (
    <div className={`rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br ${style.gradient}`}>
      {/* Card header */}
      <div className="px-8 pt-8 pb-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-4xl">{style.icon}</span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${style.badge}`}>
            {section.category === 'government' ? 'Government Regulations' : 'Company Policy'}
          </span>
        </div>
        <h2 className={`text-2xl font-bold text-white mb-2`}>{section.title}</h2>
        {section.subtitle && (
          <p className="text-white/60 text-sm leading-relaxed">{section.subtitle}</p>
        )}
      </div>

      {/* Points */}
      <div className="px-8 py-6 space-y-5">
        {section.points.map((point, idx) => (
          <div key={point.id} className="flex gap-4">
            <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold mt-0.5 ${style.numBg}`}>
              {idx + 1}
            </div>
            <div>
              {point.heading && (
                <p className={`font-semibold text-sm mb-1 ${style.accent}`}>{point.heading}</p>
              )}
              <p className="text-white/70 text-sm leading-relaxed">{point.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function TermsPage() {
  const sections = await getTermsSections();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-green-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="flex items-center justify-center gap-2 text-slate-400 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-orange-400">Terms &amp; Conditions</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-white/80 mb-6">
            <span>📋</span> Legal &amp; Policy
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            Terms &amp; <span className="text-orange-400">Conditions</span>
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Please read these terms carefully before using our services or engaging in any property transaction through Lalpurja Nepal.
          </p>
        </div>
      </section>

      {/* Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {sections.length === 0 ? (
          <p className="text-center text-gray-400 py-20">No terms available yet.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {sections.map(section => (
              <TermsCard key={section.id} section={section} />
            ))}
          </div>
        )}

        {/* Footer note */}
        <div className="mt-12 bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
          <p className="text-gray-500 text-sm">
            By using Lalpurja Nepal&apos;s services, you agree to abide by both the government regulations and company policies outlined above.
            For any questions, please{' '}
            <Link href="/contact" className="text-green-600 hover:underline font-medium">contact us</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
