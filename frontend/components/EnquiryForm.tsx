'use client';
import { useState } from 'react';
import { submitEnquiry } from '@/lib/api';

interface Props {
  propertyId: string;
  propertyTitle: string;
  purpose: string;
}

export default function EnquiryForm({ propertyId, propertyTitle, purpose }: Props) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    const res = await submitEnquiry({
      property_id: propertyId,
      property_title: propertyTitle,
      purpose,
      ...form,
    });
    setStatus(res.success ? 'success' : 'error');
  }

  if (status === 'success') {
    return (
      <div className="text-center py-6">
        <div className="text-4xl mb-3">?</div>
        <p className="font-semibold text-gray-900">Enquiry Sent!</p>
        <p className="text-sm text-gray-500 mt-1">Our team will contact you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-4">
      <input
        required
        type="text"
        placeholder="Your name"
        value={form.name}
        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
      />
      <input
        required
        type="tel"
        placeholder="Phone number"
        value={form.phone}
        onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
      />
      <input
        type="email"
        placeholder="Email (optional)"
        value={form.email}
        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
      />
      <textarea
        rows={3}
        placeholder="Message (optional)"
        value={form.message}
        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
        className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200 resize-none"
      />
      {status === 'error' && <p className="text-xs text-red-500">Failed to send. Please try again.</p>}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
      >
        {status === 'loading' ? 'Sending...' : '?? Send Enquiry'}
      </button>
    </form>
  );
}
