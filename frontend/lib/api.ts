const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

export interface HeroImage {
  id: number;
  page: string;
  image: string;
  title: string;
  subtitle: string;
}

export interface Enquiry {
  property_id: string;
  property_title: string;
  purpose: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}

export interface PropertyImage {
  id: number;
  image: string | null;
  video: string | null;
  order: number;
}

export interface Property {
  id: number;
  property_id: string;
  title: string;
  property_type: string;
  district: string;
  city: string;
  area: string;
  municipality: string;
  ward_no: string;
  price: string;
  negotiable: boolean;
  property_area: string;
  property_face: string;
  road_type: string;
  road_access: string;
  description: string;
  landmark: string;
  ring_road: string;
  hospital: string;
  airport: string;
  pharmacy: string;
  bhatbhateni: string;
  school: string;
  college: string;
  gym: string;
  public_transport: string;
  police_station: string;
  pashupatinath: string;
  boudhanath: string;
  atm: string;
  hotel: string;
  restaurant: string;
  banquet: string;
  ward_office: string;
  is_exclusive: boolean;
  views: number;
  date_posted: string;
  image: string | null;
  extra_images: PropertyImage[];
  home_loan_available?: boolean;
  rent_per_month?: string;
  status?: string;
}

export interface Review {
  id: number;
  reviewer_name: string;
  reviewer_avatar: string | null;
  rating: number;
  review_text: string;
  date_posted: string;
  order: number;
  is_active: boolean;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  order: number;
}

export async function getSoldProperties(): Promise<(Property & { purpose: 'sale' | 'rent' })[]> {
  const res = await fetch(`${API_BASE}/sold-properties/`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getSaleProperties(params?: Record<string, string>): Promise<Property[]> {
  const query = params ? '?' + new URLSearchParams(params).toString() : '';
  const res = await fetch(`${API_BASE}/sale-properties/${query}`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getSaleProperty(id: string): Promise<Property | null> {
  const res = await fetch(`${API_BASE}/sale-properties/${id}/`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export async function getRentProperties(params?: Record<string, string>): Promise<Property[]> {
  const query = params ? '?' + new URLSearchParams(params).toString() : '';
  const res = await fetch(`${API_BASE}/rent-properties/${query}`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getRentProperty(id: string): Promise<Property | null> {
  const res = await fetch(`${API_BASE}/rent-properties/${id}/`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export async function getNavLocations(purpose: 'sale' | 'rent'): Promise<Record<string, string[]>> {
  const res = await fetch(`${API_BASE}/nav-locations/?purpose=${purpose}`, { cache: 'no-store' });
  if (!res.ok) return {};
  return res.json();
}

export async function getReviews(): Promise<Review[]> {
  const res = await fetch(`${API_BASE}/reviews/`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getReview(id: number): Promise<Review | null> {
  const res = await fetch(`${API_BASE}/reviews/${id}/`, { cache: 'no-store' });
  if (!res.ok) return null;
  return res.json();
}

export async function getFAQs(): Promise<FAQ[]> {
  const res = await fetch(`${API_BASE}/faqs/`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getHeroes(page?: string): Promise<HeroImage[]> {
  const query = page ? `?page=${page}` : '';
  const res = await fetch(`${API_BASE}/heroes/${query}`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getHero(page: string): Promise<HeroImage | null> {
  const res = await fetch(`${API_BASE}/heroes/?page=${page}`, { cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  return data[0] ?? null;
}

export async function submitEnquiry(data: Enquiry): Promise<{ success: boolean; message: string }> {
  const res = await fetch(`${API_BASE}/enquiries/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) return { success: false, message: 'Failed to submit enquiry.' };
  return res.json();
}

export interface TeamMember {
  id: number;
  name: string;
  position: string;
  photo: string | null;
  bio: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  youtube: string;
  order: number;
}

export interface Branch {
  id: number;
  name: string;
  address: string;
  city: string;
  district: string;
  phone: string;
  email: string;
  map_url: string;
  is_main: boolean;
}

export interface Founder {
  id: number;
  name: string;
  title: string;
  photo: string | null;
  message: string;
  facebook: string;
  instagram: string;
  linkedin: string;
}

export interface AboutPage {
  id: number;
  heading: string;
  description: string;
  image: string | null;
}

export interface TermsPoint {
  id: number;
  heading: string;
  body: string;
  order: number;
}

export interface TermsSection {
  id: number;
  category: 'government' | 'company';
  title: string;
  subtitle: string;
  order: number;
  points: TermsPoint[];
}

export async function getTermsSections(): Promise<TermsSection[]> {
  try {
    const res = await fetch(`${API_BASE}/terms/`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}


export async function getTeam(): Promise<TeamMember[]> {
  const res = await fetch(`${API_BASE}/team/`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getBranches(): Promise<Branch[]> {
  const res = await fetch(`${API_BASE}/branches/`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export async function getBranch(id: number): Promise<Branch | null> {
  try {
    const res = await fetch(`${API_BASE}/branches/${id}/`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

export async function getDistricts(): Promise<string[]> {
  try {
    const res = await fetch(`${API_BASE}/districts/`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export async function getFounder(): Promise<Founder | null> {
  try {
    const res = await fetch(`${API_BASE}/founder/`, { cache: 'no-store' });
    if (!res.ok) return null;
    const text = await res.text();
    if (!text || text === 'null') return null;
    return JSON.parse(text);
  } catch { return null; }
}

export async function getAbout(): Promise<AboutPage | null> {
  try {
    const res = await fetch(`${API_BASE}/about/`, { cache: 'no-store' });
    if (!res.ok) return null;
    const text = await res.text();
    if (!text || text === 'null') return null;
    return JSON.parse(text);
  } catch { return null; }
}


export interface SiteConfig {
  company_name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  facebook_url: string;
  instagram_url: string;
  tiktok_url: string;
  youtube_url: string;
  google_map_url: string;
  google_map_embed: string;
  logo: string | null;
}

export async function getSiteConfig(): Promise<SiteConfig> {
  try {
    const res = await fetch(`${API_BASE}/site-config/`, { cache: 'no-store' });
    if (!res.ok) return getDefaultSiteConfig();
    return res.json();
  } catch { return getDefaultSiteConfig(); }
}

function getDefaultSiteConfig(): SiteConfig {
  return {
    company_name: 'Lalpurja Nepal',
    tagline: 'Your trusted real estate partner across all 77 districts of Nepal.',
    phone: '+977 985-1342035',
    email: 'lalpurjanp@gmail.com',
    address: 'Sorakhutte, Kathmandu, Nepal',
    facebook_url: '',
    instagram_url: '',
    tiktok_url: '',
    youtube_url: '',
    google_map_url: '',
    google_map_embed: '',
    logo: null,
  };
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch(`${API_BASE}/services/`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export interface WhyChooseItem {
  id: number;
  icon: string;
  title: string;
  description: string;
  order: number;
}

export interface WhyChooseStat {
  id: number;
  value: string;
  label: string;
  order: number;
}

export async function getWhyChooseUs(): Promise<WhyChooseItem[]> {
  try {
    const res = await fetch(`${API_BASE}/why-choose-us/`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export async function getWhyChooseStats(): Promise<WhyChooseStat[]> {
  try {
    const res = await fetch(`${API_BASE}/why-choose-stats/`, { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
  } catch { return []; }
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
}

export interface AuthResponse {
  access: string;
  refresh: string;
  user: AuthUser;
}

export async function registerUser(name: string, email: string, password: string): Promise<{ data?: AuthResponse; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data.error || 'Registration failed.' };
    return { data };
  } catch { return { error: 'Network error.' }; }
}

export async function loginUser(email: string, password: string): Promise<{ data?: AuthResponse; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/auth/login/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return { error: data.error || 'Login failed.' };
    return { data };
  } catch { return { error: 'Network error.' }; }
}

export async function submitProperty(formData: FormData, token: string): Promise<{ success?: boolean; property_id?: string; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/submit-property/`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    });
    if (res.status === 401) return { error: 'SESSION_EXPIRED' };
    const data = await res.json();
    if (!res.ok) return { error: JSON.stringify(data) };
    return data;
  } catch { return { error: 'Network error.' }; }
}
