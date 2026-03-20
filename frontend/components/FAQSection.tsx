'use client';
import { FAQ } from '@/lib/api';
import { useState } from 'react';

function FAQItem({ faq, index }: { faq: FAQ; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(!open)}
      >
        <span className="font-medium text-gray-900 pr-4 text-sm">{faq.question}</span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all ${open ? 'bg-red-600 text-white rotate-180' : 'bg-gray-100 text-gray-500'}`}>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-3">
          {faq.answer}
        </div>
      )}
    </div>
  );
}

export default function FAQSection({ faqs }: { faqs: FAQ[] }) {
  if (!faqs.length) return null;
  const half = Math.ceil(faqs.length / 2);
  const left = faqs.slice(0, half);
  const right = faqs.slice(half);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold"><span className="text-slate-900">Frequently</span> <span className="text-orange-500">Asked Questions</span></h2>
          <p className="text-gray-500 mt-2">Everything you need to know about buying and renting property in Nepal.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            {left.map((faq, i) => <FAQItem key={faq.id} faq={faq} index={i} />)}
          </div>
          <div className="space-y-3">
            {right.map((faq, i) => <FAQItem key={faq.id} faq={faq} index={i} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
