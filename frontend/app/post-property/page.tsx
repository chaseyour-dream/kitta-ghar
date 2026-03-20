'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { submitProperty } from '@/lib/api';

const DISTRICTS = [
  'Achham','Arghakhanchi','Baglung','Baitadi','Bajhang','Bajura','Banke','Bara','Bardiya',
  'Bhaktapur','Bhojpur','Chitwan','Dadeldhura','Dailekh','Dang','Darchula','Dhading',
  'Dhankuta','Dhanusa','Dolakha','Dolpa','Doti','Eastern Rukum','Gorkha','Gulmi','Humla',
  'Ilam','Jajarkot','Jhapa','Jumla','Kailali','Kalikot','Kanchanpur','Kapilvastu','Kaski',
  'Kathmandu','Kavrepalanchok','Khotang','Lalitpur','Lamjung','Mahottari','Makwanpur',
  'Manang','Morang','Mugu','Mustang','Myagdi','Nawalpur','Nuwakot','Okhaldhunga','Palpa',
  'Panchthar','Parbat','Parsa','Pyuthan','Ramechhap','Rasuwa','Rautahat','Rolpa','Rupandehi',
  'Salyan','Sankhuwasabha','Saptari','Sarlahi','Sindhuli','Sindhupalchok','Siraha',
  'Solukhumbu','Sunsari','Surkhet','Syangja','Tanahu','Taplejung','Terhathum','Udayapur',
  'Western Rukum',
];

const PROPERTY_TYPES = ['House','Land','Flat','Apartment','Commercial Property','Residential Property'];
const FACES = ['North','South','East','West','North-East','North-West','South-East','South-West'];
const ROAD_TYPES = ['Blacktopped','Graveled','Soil','No Road'];

const inputCls = 'w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-transparent bg-white';
const labelCls = 'block text-sm font-medium text-gray-700 mb-1';
const sectionCls = 'bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4';

export default function PostPropertyPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [purpose, setPurpose] = useState<'sale' | 'rent'>('sale');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Cover image
  const [coverPreview, setCoverPreview] = useState<string | null>(null);
  const coverRef = useRef<HTMLInputElement>(null);

  // Extra images (up to 5) — stored as File objects so they accumulate
  const [extraFiles, setExtraFiles] = useState<File[]>([]);
  const [extraPreviews, setExtraPreviews] = useState<string[]>([]);
  const extrasRef = useRef<HTMLInputElement>(null);

  // Video
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const videoRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    title: '', property_type: 'House', district: 'Kathmandu', city: '', area: '',
    municipality: '', ward_no: '', price: '', negotiable: false,
    property_area: '', property_face: '', road_type: '', road_access: '',
    description: '', landmark: '', ring_road: '',
    hospital: '', airport: '', pharmacy: '', bhatbhateni: '', school: '',
    college: '', gym: '', public_transport: '', police_station: '',
    pashupatinath: '', boudhanath: '', atm: '', hotel: '', restaurant: '',
    banquet: '', ward_office: '',
    home_loan_available: false, rent_per_month: '',
  });

  useEffect(() => {
    const t = localStorage.getItem('auth_token');
    if (!t) router.push('/login?redirect=/post-property');
    else setToken(t);
  }, [router]);

  function set(key: string, val: string | boolean) {
    setForm(f => ({ ...f, [key]: val }));
  }

  function handleCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setCoverPreview(URL.createObjectURL(file));
  }

  function handleExtras(e: React.ChangeEvent<HTMLInputElement>) {
    const incoming = Array.from(e.target.files || []);
    if (!incoming.length) return;
    setExtraFiles(prev => {
      const merged = [...prev, ...incoming].slice(0, 5);
      setExtraPreviews(merged.map(f => URL.createObjectURL(f)));
      return merged;
    });
    // reset input so same file can be re-selected if needed
    if (extrasRef.current) extrasRef.current.value = '';
  }

  function handleVideo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setVideoPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!token) return;
    setError(''); setSubmitting(true);

    const fd = new FormData();
    fd.append('purpose', purpose);
    Object.entries(form).forEach(([k, v]) => {
      if (purpose === 'sale' && k === 'rent_per_month') return;
      if (purpose === 'rent' && k === 'home_loan_available') return;
      fd.append(k, String(v));
    });

    const coverFile = coverRef.current?.files?.[0];
    if (coverFile) fd.append('image', coverFile);

    extraFiles.forEach(f => fd.append('extra_images', f));

    const videoFile = videoRef.current?.files?.[0];
    if (videoFile) fd.append('video', videoFile);

    const result = await submitProperty(fd, token);
    setSubmitting(false);
    if (result.error === 'SESSION_EXPIRED') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      router.push('/login?redirect=/post-property');
      return;
    }
    if (result.error) { setError(result.error); return; }
    setSuccess(`Property submitted! ID: ${result.property_id}. It will be visible after admin approval.`);
  }

  function resetForm() {
    setSuccess('');
    setCoverPreview(null);
    setExtraFiles([]);
    setExtraPreviews([]);
    setVideoPreview(null);
    if (coverRef.current) coverRef.current.value = '';
    if (extrasRef.current) extrasRef.current.value = '';
    if (videoRef.current) videoRef.current.value = '';
    setForm(f => ({ ...f, title: '', description: '' }));
  }

  if (!token) return null;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-orange-400">Post Property</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">Post Your <span className="text-orange-400">Property</span></h1>
          <p className="text-slate-300">Fill in the details below. Our team will review and publish your listing.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-xl font-bold text-green-800 mb-2">Submitted!</h2>
            <p className="text-green-700 mb-6">{success}</p>
            <div className="flex gap-3 justify-center">
              <Link href="/" className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors">Back to Home</Link>
              <button onClick={resetForm}
                className="border border-green-300 text-green-700 px-6 py-3 rounded-xl font-semibold hover:bg-green-50 transition-colors">
                Post Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Purpose toggle */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">What do you want to do?</h2>
              <div className="flex gap-3">
                {(['sale', 'rent'] as const).map(p => (
                  <button key={p} type="button" onClick={() => setPurpose(p)}
                    className={`flex-1 py-3 rounded-xl font-semibold text-sm border-2 transition-all ${purpose === p ? 'bg-green-600 border-green-600 text-white' : 'border-gray-200 text-gray-600 hover:border-green-300'}`}>
                    {p === 'sale' ? '🏷️ Sell Property' : '🔑 Rent Property'}
                  </button>
                ))}
              </div>
            </div>

            {/* Basic Info */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">Basic Information</h2>
              <div>
                <label className={labelCls}>Property Title *</label>
                <input className={inputCls} value={form.title} required placeholder="e.g. 3BHK House in Kathmandu"
                  onChange={e => set('title', e.target.value)} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>Property Type *</label>
                  <select className={inputCls} value={form.property_type} onChange={e => set('property_type', e.target.value)}>
                    {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Property Area</label>
                  <input className={inputCls} value={form.property_area} placeholder="e.g. 5 Aana"
                    onChange={e => set('property_area', e.target.value)} />
                </div>
              </div>
              <div>
                <label className={labelCls}>Description *</label>
                <textarea className={inputCls} rows={4} value={form.description} required
                  placeholder="Describe the property in detail..."
                  onChange={e => set('description', e.target.value)} />
              </div>
            </div>

            {/* Location */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">Location</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>District *</label>
                  <select className={inputCls} value={form.district} onChange={e => set('district', e.target.value)}>
                    {DISTRICTS.map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>City *</label>
                  <input className={inputCls} value={form.city} required placeholder="e.g. Kathmandu"
                    onChange={e => set('city', e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Area / Locality *</label>
                  <input className={inputCls} value={form.area} required placeholder="e.g. Baneshwor"
                    onChange={e => set('area', e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Municipality</label>
                  <input className={inputCls} value={form.municipality} placeholder="e.g. Kathmandu Metropolitan"
                    onChange={e => set('municipality', e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Ward No.</label>
                  <input className={inputCls} value={form.ward_no} placeholder="e.g. 10"
                    onChange={e => set('ward_no', e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Landmark</label>
                  <input className={inputCls} value={form.landmark} placeholder="e.g. Near Pashupatinath"
                    onChange={e => set('landmark', e.target.value)} />
                </div>
                <div>
                  <label className={labelCls}>Ring Road Distance</label>
                  <input className={inputCls} value={form.ring_road} placeholder="e.g. 500m from Ring Road"
                    onChange={e => set('ring_road', e.target.value)} />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">Pricing</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className={labelCls}>{purpose === 'rent' ? 'Monthly Rent *' : 'Sale Price *'}</label>
                  <input className={inputCls} value={purpose === 'rent' ? form.rent_per_month : form.price} required
                    placeholder={purpose === 'rent' ? 'e.g. 25,000' : 'e.g. 1 Crore 50 Lakh'}
                    onChange={e => set(purpose === 'rent' ? 'rent_per_month' : 'price', e.target.value)} />
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                  <input type="checkbox" checked={form.negotiable} onChange={e => set('negotiable', e.target.checked)}
                    className="w-4 h-4 rounded accent-green-600" />
                  Price is Negotiable
                </label>
                {purpose === 'sale' && (
                  <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
                    <input type="checkbox" checked={form.home_loan_available} onChange={e => set('home_loan_available', e.target.checked)}
                      className="w-4 h-4 rounded accent-green-600" />
                    Home Loan Available
                  </label>
                )}
              </div>
            </div>

            {/* Property Details */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">Property Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Property Face</label>
                  <select className={inputCls} value={form.property_face} onChange={e => set('property_face', e.target.value)}>
                    <option value="">Select</option>
                    {FACES.map(f => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Road Type</label>
                  <select className={inputCls} value={form.road_type} onChange={e => set('road_type', e.target.value)}>
                    <option value="">Select</option>
                    {ROAD_TYPES.map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Road Access</label>
                  <input className={inputCls} value={form.road_access} placeholder="e.g. 13 Feet"
                    onChange={e => set('road_access', e.target.value)} />
                </div>
              </div>
            </div>

            {/* Facilities */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">Nearby Facilities <span className="text-gray-400 font-normal text-sm">(optional — distance)</span></h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  ['hospital','🏥 Hospital'],['airport','✈️ Airport'],['pharmacy','💊 Pharmacy'],
                  ['bhatbhateni','🛒 Bhatbhateni'],['school','🏫 School'],['college','🎓 College'],
                  ['gym','💪 Gym'],['public_transport','🚌 Public Transport'],['police_station','👮 Police Station'],
                  ['pashupatinath','🛕 Pashupatinath'],['boudhanath','🕌 Boudhanath'],['atm','🏧 ATM'],
                  ['hotel','🏨 Hotel'],['restaurant','🍽️ Restaurant'],['banquet','🎉 Banquet'],
                  ['ward_office','🏛️ Ward Office'],
                ].map(([key, label]) => (
                  <div key={key}>
                    <label className={labelCls}>{label}</label>
                    <input className={inputCls} value={(form as unknown as Record<string, string>)[key]} placeholder="e.g. 500m"
                      onChange={e => set(key, e.target.value)} />
                  </div>
                ))}
              </div>
            </div>

            {/* Media Upload */}
            <div className={sectionCls}>
              <h2 className="font-bold text-gray-900 text-lg">Photos &amp; Video</h2>

              {/* Cover Photo */}
              <div>
                <label className={labelCls}>Cover Photo <span className="text-red-500">*</span></label>
                <div
                  className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 transition-colors"
                  onClick={() => coverRef.current?.click()}>
                  {coverPreview ? (
                    <img src={coverPreview} alt="cover" className="mx-auto h-40 object-cover rounded-lg" />
                  ) : (
                    <>
                      <div className="text-3xl mb-1">🖼️</div>
                      <p className="text-gray-500 text-sm">Click to upload cover photo</p>
                      <p className="text-gray-400 text-xs mt-1">JPG, PNG — 1 image</p>
                    </>
                  )}
                  <input ref={coverRef} type="file" accept="image/*" className="hidden" onChange={handleCover} />
                </div>
              </div>

              {/* Extra Photos */}
              <div>
                <label className={labelCls}>Extra Photos <span className="text-gray-400 font-normal">(up to 5)</span></label>
                <div
                  className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 transition-colors"
                  onClick={() => extrasRef.current?.click()}>
                  <div className="text-3xl mb-1">📷</div>
                  <p className="text-gray-500 text-sm">Click to upload extra photos</p>
                  <p className="text-gray-400 text-xs mt-1">JPG, PNG — up to 5 images</p>
                  <input ref={extrasRef} type="file" accept="image/*" multiple className="hidden" onChange={handleExtras} />
                </div>
                {extraPreviews.length > 0 && (
                  <div className="flex gap-3 flex-wrap mt-3">
                    {extraPreviews.map((src: string, i: number) => (
                      <div key={i} className="relative w-24 h-20 rounded-xl overflow-hidden border border-gray-200 group">
                        <img src={src} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => {
                            setExtraFiles(prev => {
                              const updated = prev.filter((_, idx) => idx !== i);
                              setExtraPreviews(updated.map(f => URL.createObjectURL(f)));
                              return updated;
                            });
                          }}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >✕</button>
                        <span className="absolute bottom-0 left-0 right-0 text-center text-xs bg-slate-700/70 text-white py-0.5">{i + 1}</span>
                      </div>
                    ))}
                    {extraFiles.length < 5 && (
                      <div
                        className="w-24 h-20 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-green-400 transition-colors text-gray-400 text-xs gap-1"
                        onClick={() => extrasRef.current?.click()}>
                        <span className="text-xl">+</span>
                        <span>Add more</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Video */}
              <div>
                <label className={labelCls}>Video <span className="text-gray-400 font-normal">(optional)</span></label>
                <div
                  className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 transition-colors"
                  onClick={() => videoRef.current?.click()}>
                  {videoPreview ? (
                    <video src={videoPreview} controls className="mx-auto max-h-40 rounded-lg" />
                  ) : (
                    <>
                      <div className="text-3xl mb-1">🎬</div>
                      <p className="text-gray-500 text-sm">Click to upload a video</p>
                      <p className="text-gray-400 text-xs mt-1">MP4, MOV, etc.</p>
                    </>
                  )}
                  <input ref={videoRef} type="file" accept="video/*" className="hidden" onChange={handleVideo} />
                </div>
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{error}</div>
            )}

            <button type="submit" disabled={submitting}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-bold py-4 rounded-2xl text-lg transition-colors shadow-lg">
              {submitting ? 'Submitting…' : '🏠 Submit Property for Review'}
            </button>
            <p className="text-center text-xs text-gray-400">Your listing will be reviewed by our team before going live.</p>
          </form>
        )}
      </div>
    </main>
  );
}
