'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';

const TO_SQFT = {
  ropani: 5476, aana: 342.25, paisa: 85.56, daam: 21.39,
  bigha: 72900, kattha: 3645, dhur: 182.25,
  sqft: 1, sqm: 10.7639,
};
type Field = keyof typeof TO_SQFT;
function toSqft(val: number, unit: Field) { return val * TO_SQFT[unit]; }
function fromSqft(sqft: number, unit: Field) { return sqft / TO_SQFT[unit]; }
function fmt(n: number) { if (n === 0) return ''; return parseFloat(n.toPrecision(7)).toString(); }
const ROPANI_FIELDS: Field[] = ['ropani', 'aana', 'paisa', 'daam'];
const BIGHA_FIELDS: Field[] = ['bigha', 'kattha', 'dhur'];
const METRIC_FIELDS: Field[] = ['sqft', 'sqm'];
const LABELS: Record<Field, string> = {
  ropani: 'Ropani', aana: 'Aana', paisa: 'Paisa', daam: 'Daam',
  bigha: 'Bigha', kattha: 'Kattha', dhur: 'Dhur', sqft: 'Sq. Feet', sqm: 'Sq. Meter',
};
const EMPTY = Object.fromEntries(Object.keys(TO_SQFT).map(k => [k, ''])) as Record<Field, string>;

export default function UnitCalculatorPage() {
  const [values, setValues] = useState<Record<Field, string>>(EMPTY);
  const handleChange = useCallback((field: Field, raw: string) => {
    if (raw === '') { setValues({ ...EMPTY }); return; }
    const num = parseFloat(raw);
    if (isNaN(num) || num < 0) return;
    const base = toSqft(num, field);
    const next = {} as Record<Field, string>;
    (Object.keys(TO_SQFT) as Field[]).forEach(k => { next[k] = k === field ? raw : fmt(fromSqft(base, k)); });
    setValues(next);
  }, []);
  const clear = () => setValues({ ...EMPTY });
  const inp = 'w-full px-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:border-orange-400 text-sm text-slate-800 bg-white transition-colors';

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-orange-400">Unit Calculator</span>
          </div>
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-2xl">📐</span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-2">Land Area <span className="text-orange-400">Converter</span></h1>
              <p className="text-slate-300 text-base">Convert between Nepali land units in real time. Type in any field and all others update instantly.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Calculator card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-orange-400 rounded-full" />
              Enter a value in any field to convert all units
            </h2>
            <button onClick={clear} className="text-xs text-slate-400 hover:text-red-500 border border-slate-200 hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors">Clear All</button>
          </div>
          <div className="p-6 md:p-8 space-y-8">
            {/* Ropani */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center"><span className="text-orange-600 text-sm font-bold">R</span></div>
                <div><h3 className="text-sm font-bold text-slate-800">Ropani System</h3><p className="text-xs text-slate-400">Hilly and Mountain Regions</p></div>
                <span className="ml-auto text-xs bg-orange-50 text-orange-600 border border-orange-100 px-2 py-0.5 rounded-full font-medium">Hilly</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {ROPANI_FIELDS.map(f => (
                  <div key={f}>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{LABELS[f]}</label>
                    <input type="number" min="0" step="any" placeholder="0" value={values[f]} onChange={e => handleChange(f, e.target.value)} className={inp} />
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-dashed border-slate-100" />
            {/* Bigha */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center"><span className="text-sky-600 text-sm font-bold">B</span></div>
                <div><h3 className="text-sm font-bold text-slate-800">Bigha System</h3><p className="text-xs text-slate-400">Terai Region (Southern Plains)</p></div>
                <span className="ml-auto text-xs bg-sky-50 text-sky-600 border border-sky-100 px-2 py-0.5 rounded-full font-medium">Terai</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {BIGHA_FIELDS.map(f => (
                  <div key={f}>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{LABELS[f]}</label>
                    <input type="number" min="0" step="any" placeholder="0" value={values[f]} onChange={e => handleChange(f, e.target.value)} className={inp} />
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-dashed border-slate-100" />
            {/* Metric */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center"><span className="text-slate-600 text-sm font-bold">M</span></div>
                <div><h3 className="text-sm font-bold text-slate-800">Metric / Imperial</h3><p className="text-xs text-slate-400">Square Feet and Square Meters</p></div>
                <span className="ml-auto text-xs bg-slate-50 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-full font-medium">Universal</span>
              </div>
              <div className="grid grid-cols-2 gap-4 max-w-sm">
                {METRIC_FIELDS.map(f => (
                  <div key={f}>
                    <label className="block text-xs font-semibold text-slate-500 mb-1.5">{LABELS[f]}</label>
                    <input type="number" min="0" step="any" placeholder="0" value={values[f]} onChange={e => handleChange(f, e.target.value)} className={inp} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reference tables */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-orange-400 px-5 py-3.5 flex items-center gap-2">
              <span className="text-white text-lg">🏔️</span>
              <div><h3 className="text-white font-bold text-sm">Ropani System</h3><p className="text-orange-100 text-xs">Hilly and Mountain Regions</p></div>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Unit</th>
                  <th className="text-left px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Divisions</th>
                  <th className="text-right px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">m²</th>
                  <th className="text-right px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">ft²</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { unit: 'Daam', div: '—', m2: '1.99', ft: '21.39' },
                  { unit: 'Paisa', div: '4 Daam', m2: '7.95', ft: '85.56' },
                  { unit: 'Aana', div: '4 Paisa', m2: '31.80', ft: '342.25' },
                  { unit: 'Ropani', div: '16 Aana', m2: '508.74', ft: '5,476' },
                ].map(r => (
                  <tr key={r.unit} className="hover:bg-orange-50/50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-slate-800">{r.unit}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{r.div}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{r.m2}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{r.ft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-sky-600 to-sky-500 px-5 py-3.5 flex items-center gap-2">
              <span className="text-white text-lg">🌾</span>
              <div><h3 className="text-white font-bold text-sm">Bigha System</h3><p className="text-sky-100 text-xs">Terai Region (Southern Plains)</p></div>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="text-left px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Unit</th>
                  <th className="text-left px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">Divisions</th>
                  <th className="text-right px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">m²</th>
                  <th className="text-right px-4 py-2.5 text-xs font-bold text-slate-500 uppercase tracking-wider">ft²</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {[
                  { unit: 'Dhur', div: '—', m2: '16.93', ft: '182.25' },
                  { unit: 'Kattha', div: '20 Dhur', m2: '338.62', ft: '3,645' },
                  { unit: 'Bigha', div: '20 Kattha', m2: '6,772.41', ft: '72,900' },
                ].map(r => (
                  <tr key={r.unit} className="hover:bg-sky-50/50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-slate-800">{r.unit}</td>
                    <td className="px-4 py-3 text-slate-400 text-xs">{r.div}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{r.m2}</td>
                    <td className="px-4 py-3 text-right text-slate-600">{r.ft}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick reference */}
        <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-sky-600 text-sm font-bold">i</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-700 mb-2">Quick Reference</p>
              <ul className="space-y-1 text-xs text-slate-500">
                <li>1 Ropani = 16 Aana = 64 Paisa = 256 Daam = 508.74 m² = 5,476 ft²</li>
                <li>1 Bigha = 20 Kattha = 400 Dhur = 6,772.41 m² = 72,900 ft² ≈ 13.31 Ropani</li>
                <li>1 Ropani ≈ 74 ft × 74 ft</li>
                <li className="text-slate-400">Ropani system is used in hilly/mountain regions. Bigha system is used in Terai.</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
