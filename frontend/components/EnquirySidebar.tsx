'use client';
import { useState } from 'react';
import { submitEnquiry } from '@/lib/api';

interface Props {
  propertyId: string;
  propertyTitle: string;
  purpose: string;
  propertyArea?: string;
  propertyFace?: string;
  roadAccess?: string;
  district?: string;
}

export default function EnquirySidebar({ propertyId, propertyTitle, purpose, propertyArea, propertyFace, roadAccess, district }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    const res = await submitEnquiry({ property_id: propertyId, property_title: propertyTitle, purpose, name, phone, email, message });
    setStatus(res.success ? 'success' : 'error');
  }

  const quickFacts = [
    { icon: '??', label: 'Area', val: propertyArea },
    { icon: '??', label: 'Facing', val: propertyFace },
    { icon: '???', label: 'Road', val: roadAccess },
    { icon: '???', label: 'District', val: district },
  ].filter(f => f.val);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 sticky top-4 overflow-hidden">
      {/* Quick Facts */}
      {quickFacts.length > 0 && (
        <div className="bg-gradient-to-br from-red-50 to-orange-50 px-6 py-4 border-b border-red-100">
          <h4 className="font-semibold text-gray-800 mb-3 text-sm">Quick Facts</h4>
          <div className="grid grid-cols-2 gap-2">
            {quickFacts.map(f => (
              <div key={f.label} className="flex items-center gap-2 text-sm">
                <span>{f.icon}</span>
                <div>
                  <div className="text-xs text-gray-400">{f.label}</div>
                  <div className="font-medium text-gray-800 text-xs">{f.val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Contact */}
      <div className="p-6">
        <h3 className="font-bold text-gray-900 mb-1">Interested in this property?</h3>
        <p className="text-sm text-gray-500 mb-4">Call us or send an enquiry below.</p>

        {/* Call / WhatsApp */}
        <div className="flex gap-2 mb-5">
          <a href="tel:+977-1-XXXXXXX" className="flex-1 flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm">
            ?? Call
          </a>
          <a href="https://wa.me/977XXXXXXXXX" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-1.5 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm">
            ?? WhatsApp
          </a>
        </div>

        {/* Enquiry form */}
        {status === 'success' ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-2">?</div>
            <p className="font-semibold text-gray-800">Enquiry Sent!</p>
            <p className="text-sm text-gray-500 mt-1">We will get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              required
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
            />
            <input
              required
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
            />
            <input
              type="email"
              placeholder="Email (optional)"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-200"
            />
            <textarea
              rows={3}
              placeholder="Message (optional)"
              value={message}
              onChange={e => setMessage(e.target.value)}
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
        )}

        <div className="mt-4 pt-4 border-t border-gray-50 text-xs text-gray-400 text-center">
          Property ID: <span className="font-semibold text-gray-600">{propertyId}</span>
        </div>
      </div>
    </div>
  );
}
