'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';

export default function EMICalculatorPage() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');

  const result = useMemo(() => {
    const P = parseFloat(principal);
    const annualRate = parseFloat(rate);
    const t = parseFloat(tenure);
    if (!P || !annualRate || !t || P <= 0 || annualRate <= 0 || t <= 0) return null;
    const months = tenureType === 'years' ? t * 12 : t;
    const r = annualRate / 12 / 100;
    const emi = (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const total = emi * months;
    const interest = total - P;
    return {
      emi: Math.round(emi),
      total: Math.round(total),
      interest: Math.round(interest),
      months: Math.round(months),
      principalPct: Math.round((P / total) * 100),
      interestPct: Math.round((interest / total) * 100),
    };
  }, [principal, rate, tenure, tenureType]);

  const fmt = (n: number) => n.toLocaleString('en-NP');
  const inp = 'w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 text-sm text-slate-800 bg-white transition-colors';

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-orange-400">EMI Calculator</span>
          </div>
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-2xl">🏦</span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-2">
                EMI <span className="text-orange-400">Calculator</span>
              </h1>
              <p className="text-slate-300 text-base">Calculate your monthly home loan EMI instantly. See principal vs interest breakdown in real time.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <h2 className="text-sm font-bold text-slate-700 mb-6 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-orange-400 rounded-full" />
            Enter Loan Details
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Loan Amount <span className="text-slate-400 font-normal">(Rs.)</span>
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">Rs.</span>
                <input type="number" min="0" placeholder="e.g. 5000000"
                  value={principal} onChange={e => setPrincipal(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 text-sm text-slate-800 bg-white transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Annual Interest Rate <span className="text-slate-400 font-normal">(%)</span>
              </label>
              <div className="relative">
                <input type="number" min="0" step="0.1" placeholder="e.g. 10.5"
                  value={rate} onChange={e => setRate(e.target.value)}
                  className={`${inp} pr-10`} />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">%</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Loan Tenure</label>
              <div className="flex gap-3">
                <input type="number" min="1" placeholder={tenureType === 'years' ? 'e.g. 20' : 'e.g. 240'}
                  value={tenure} onChange={e => setTenure(e.target.value)}
                  className={`${inp} flex-1`} />
                <div className="flex bg-slate-100 rounded-xl p-1 gap-1 flex-shrink-0">
                  {(['years', 'months'] as const).map(t => (
                    <button key={t} onClick={() => setTenureType(t)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tenureType === t ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}>
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {result && (
            <div className="mt-8 pt-6 border-t border-slate-100 space-y-5">
              <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white text-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
                <p className="text-orange-100 text-sm font-medium mb-1 relative">Monthly EMI</p>
                <p className="text-4xl md:text-5xl font-extrabold relative">Rs. {fmt(result.emi)}</p>
                <p className="text-orange-100 text-xs mt-2 relative">for {result.months} months</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1.5">Principal</p>
                  <p className="text-base font-bold text-slate-800">Rs. {fmt(parseFloat(principal))}</p>
                  <p className="text-xs text-slate-400 mt-1">{result.principalPct}%</p>
                </div>
                <div className="bg-red-50 rounded-xl p-4 text-center border border-red-100">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1.5">Interest</p>
                  <p className="text-base font-bold text-red-500">Rs. {fmt(result.interest)}</p>
                  <p className="text-xs text-slate-400 mt-1">{result.interestPct}%</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-4 text-center border border-orange-100">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-1.5">Total</p>
                  <p className="text-base font-bold text-orange-600">Rs. {fmt(result.total)}</p>
                  <p className="text-xs text-slate-400 mt-1">100%</p>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs text-slate-500 mb-2">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-orange-400 inline-block" />
                    Principal ({result.principalPct}%)
                  </span>
                  <span className="flex items-center gap-1.5">
                    Interest ({result.interestPct}%)
                    <span className="w-2.5 h-2.5 rounded-sm bg-red-400 inline-block" />
                  </span>
                </div>
                <div className="h-4 rounded-full bg-slate-100 overflow-hidden flex">
                  <div className="bg-orange-400 h-full transition-all duration-700 ease-out"
                    style={{ width: `${result.principalPct}%` }} />
                  <div className="bg-red-400 h-full flex-1" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sky-600 text-sm font-bold">i</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700 mb-1">How EMI is calculated</p>
              <p className="text-sm text-slate-500">EMI = P x r x (1+r)n / ((1+r)n - 1) where P = principal, r = monthly rate, n = months</p>
              <p className="text-xs text-slate-400 mt-2">This is an estimate. Actual EMI may vary based on your bank terms and processing fees.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
