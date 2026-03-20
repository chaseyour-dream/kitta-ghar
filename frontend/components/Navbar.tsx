'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { getNavLocations, SiteConfig } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';

type NavLocations = Record<string, string[]>;
type Menu = 'buy' | 'rent' | 'company' | 'tools' | 'profile' | null;

export default function Navbar({ siteConfig }: { siteConfig: SiteConfig }) {
  const { company_name, logo } = siteConfig;
  const [buyLocations, setBuyLocations] = useState<NavLocations>({});
  const [rentLocations, setRentLocations] = useState<NavLocations>({});
  const [activeMenu, setActiveMenu] = useState<Menu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, ready, logout } = useAuth();
  const isHome = pathname === '/';

  useEffect(() => {
    getNavLocations('sale').then(setBuyLocations);
    getNavLocations('rent').then(setRentLocations);
  }, []);

  useEffect(() => { setActiveMenu(null); setMobileOpen(false); setMobileExpanded(null); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setActiveMenu(null);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const toggle = (menu: Menu) => setActiveMenu(prev => prev === menu ? null : menu);

  function handleLogout() {
    logout(); setActiveMenu(null); setMobileOpen(false); router.push('/');
  }

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  const transparent = isHome && !scrolled;
  const navBg = transparent ? 'bg-transparent' : 'bg-white shadow-sm border-b border-gray-100';
  const textCls = transparent ? 'text-white' : 'text-gray-700';
  const hoverCls = transparent ? 'hover:bg-white/10 hover:text-white/80' : 'hover:bg-orange-50 hover:text-orange-600';

  return (
    <>
      <nav ref={navRef} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 flex-shrink-0 min-w-0">
              {logo
                ? <img src={logo} alt={company_name} className="h-9 w-auto object-contain flex-shrink-0"
                    style={transparent ? { filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.9))' } : undefined} />
                : <span className={`text-2xl flex-shrink-0 ${transparent ? 'text-white' : 'text-green-700'}`}>🏠</span>
              }
              <span className="font-black text-base tracking-tight truncate">
                {company_name.split(' ').map((word, i) => (
                  <span key={i} className={
                    transparent
                      ? (i === 0 ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]' : 'text-orange-300 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]')
                      : (i === 0 ? 'text-slate-900' : 'text-orange-500')
                  }>{i > 0 ? ' ' : ''}{word}</span>
                ))}
              </span>
            </Link>

            {/* Desktop nav — hidden below lg */}
            <div className="hidden lg:flex items-center gap-0.5">
              <div className="relative">
                <button onClick={() => toggle('buy')} className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>
                  Buy <ChevronIcon open={activeMenu === 'buy'} />
                </button>
                {activeMenu === 'buy' && <PropertyDropdown locations={buyLocations} purpose="sale" onClose={() => setActiveMenu(null)} />}
              </div>
              <div className="relative">
                <button onClick={() => toggle('rent')} className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>
                  Rent <ChevronIcon open={activeMenu === 'rent'} />
                </button>
                {activeMenu === 'rent' && <PropertyDropdown locations={rentLocations} purpose="rent" onClose={() => setActiveMenu(null)} />}
              </div>
              <Link href="/services" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>Services</Link>
              <div className="relative">
                <button onClick={() => toggle('tools')} className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>
                  Tools <ChevronIcon open={activeMenu === 'tools'} />
                </button>
                {activeMenu === 'tools' && <ToolsDropdown onClose={() => setActiveMenu(null)} />}
              </div>
              <div className="relative">
                <button onClick={() => toggle('company')} className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>
                  Company <ChevronIcon open={activeMenu === 'company'} />
                </button>
                {activeMenu === 'company' && <CompanyDropdown onClose={() => setActiveMenu(null)} />}
              </div>
              <Link href="/contact" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>Contact</Link>
              <Link href="/properties/sold" className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${textCls} ${hoverCls}`}>Sold</Link>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <Link href="/post-property" className="hidden lg:flex items-center gap-1.5 px-4 py-2 text-sm font-bold bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all">
                Submit Property
              </Link>
              {ready && user ? (
                <div className="relative hidden lg:block">
                  <button onClick={() => toggle('profile')}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border transition-all ${transparent ? 'border-white/30 hover:bg-white/10' : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50'}`}>
                    <div className="w-7 h-7 rounded-full bg-green-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{initials}</div>
                    <span className={`text-sm font-medium max-w-[80px] truncate ${transparent ? 'text-white' : 'text-gray-700'}`}>{user.name.split(' ')[0]}</span>
                    <ChevronIcon open={activeMenu === 'profile'} />
                  </button>
                  {activeMenu === 'profile' && <ProfileDropdown user={user} onClose={() => setActiveMenu(null)} onLogout={handleLogout} />}
                </div>
              ) : ready ? (
                <Link href="/login" className={`hidden lg:flex items-center px-4 py-2 text-sm font-semibold rounded-lg border transition-all ${transparent ? 'border-white/40 text-white hover:bg-white/10' : 'border-orange-200 text-orange-600 hover:bg-orange-600 hover:text-white'}`}>
                  Login
                </Link>
              ) : null}

              {/* Hamburger */}
              <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu"
                className={`lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg gap-1 transition-colors ${transparent ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
                <span className={`block w-5 h-0.5 rounded transition-all duration-300 origin-center ${transparent ? 'bg-white' : 'bg-gray-700'} ${mobileOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
                <span className={`block w-5 h-0.5 rounded transition-all duration-300 ${transparent ? 'bg-white' : 'bg-gray-700'} ${mobileOpen ? 'opacity-0 w-0' : ''}`} />
                <span className={`block w-5 h-0.5 rounded transition-all duration-300 origin-center ${transparent ? 'bg-white' : 'bg-gray-700'} ${mobileOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 z-40 lg:hidden bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile drawer — slides in from right */}
      <div className={`fixed top-0 right-0 bottom-0 z-50 lg:hidden w-[82vw] max-w-[340px] bg-slate-900 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>

        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10 flex-shrink-0">
          <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2">
            {logo ? <img src={logo} alt={company_name} className="h-8 w-auto object-contain" /> : <span className="text-xl">🏠</span>}
            <span className="font-black text-sm text-white truncate max-w-[160px]">{company_name}</span>
          </Link>
          <button onClick={() => setMobileOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors flex-shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable nav items */}
        <div className="flex-1 overflow-y-auto py-2">

          {/* Buy */}
          <MobileAccordion label="🏷️ Buy" isOpen={mobileExpanded === 'buy'}
            onToggle={() => setMobileExpanded(mobileExpanded === 'buy' ? null : 'buy')}>
            <MobilePropertyLinks locations={buyLocations} purpose="sale" onClose={() => setMobileOpen(false)} />
          </MobileAccordion>

          {/* Rent */}
          <MobileAccordion label="🔑 Rent" isOpen={mobileExpanded === 'rent'}
            onToggle={() => setMobileExpanded(mobileExpanded === 'rent' ? null : 'rent')}>
            <MobilePropertyLinks locations={rentLocations} purpose="rent" onClose={() => setMobileOpen(false)} />
          </MobileAccordion>

          <MobileLink href="/services" onClick={() => setMobileOpen(false)}>🛠️ Services</MobileLink>

          {/* Tools */}
          <MobileAccordion label="🔧 Tools" isOpen={mobileExpanded === 'tools'}
            onToggle={() => setMobileExpanded(mobileExpanded === 'tools' ? null : 'tools')}>
            <div className="pb-2 space-y-0.5">
              {[
                { href: '/tools/unit-calculator', label: '📐 Unit Calculator' },
                { href: '/tools/emi-calculator', label: '🏦 EMI Calculator' },
              ].map(item => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                  className="block px-6 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors rounded-lg mx-2">
                  {item.label}
                </Link>
              ))}
            </div>
          </MobileAccordion>

          {/* Company */}
          <MobileAccordion label="🏢 Company" isOpen={mobileExpanded === 'company'}
            onToggle={() => setMobileExpanded(mobileExpanded === 'company' ? null : 'company')}>
            <div className="pb-2 space-y-0.5">
              {[
                { href: '/about', label: '🏢 About Us' },
                { href: '/team', label: '👥 Our Team' },
                { href: '/branches', label: '📍 Our Branches' },
                { href: '/founder', label: '👤 Meet the Founder' },
                { href: '/terms', label: '📄 Terms & Conditions' },
              ].map(item => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                  className="block px-6 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors rounded-lg mx-2">
                  {item.label}
                </Link>
              ))}
            </div>
          </MobileAccordion>

          <MobileLink href="/contact" onClick={() => setMobileOpen(false)}>📞 Contact</MobileLink>
          <MobileLink href="/properties/sold" onClick={() => setMobileOpen(false)}>🏷️ Sold Properties</MobileLink>
        </div>

        {/* Drawer footer */}
        <div className="flex-shrink-0 border-t border-white/10 p-4 space-y-3">
          {ready && user ? (
            <>
              <div className="flex items-center gap-3 px-3 py-2 bg-white/5 rounded-xl">
                <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">{initials}</div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                  <p className="text-xs text-white/50 truncate">{user.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/profile" onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors">
                  👤 Profile
                </Link>
                <button onClick={handleLogout}
                  className="flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium text-red-400 bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-colors">
                  🚪 Sign Out
                </button>
              </div>
            </>
          ) : ready ? (
            <Link href="/login" onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-white border border-white/20 hover:bg-white/10 rounded-xl transition-colors">
              Login →
            </Link>
          ) : null}
          <Link href="/post-property" onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 py-3 text-sm font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors">
            🏠 Submit Property
          </Link>
        </div>
      </div>
    </>
  );
}

// ── Shared sub-components ─────────────────────────────────────────────────────

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

function MobileLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <Link href={href} onClick={onClick}
      className="flex items-center px-5 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">
      {children}
    </Link>
  );
}

function MobileAccordion({ label, isOpen, onToggle, children }: {
  label: string; isOpen: boolean; onToggle: () => void; children: React.ReactNode;
}) {
  return (
    <div className="border-b border-white/5">
      <button onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/5 transition-colors">
        <span>{label}</span>
        <ChevronIcon open={isOpen} />
      </button>
      {isOpen && <div className="bg-white/[0.03]">{children}</div>}
    </div>
  );
}

function MobilePropertyLinks({ locations, purpose, onClose }: { locations: NavLocations; purpose: string; onClose: () => void }) {
  const [expandedType, setExpandedType] = useState<string | null>(null);
  const types = Object.keys(locations);
  if (types.length === 0) return <p className="px-6 py-3 text-xs text-white/40">No listings available</p>;
  return (
    <div className="pb-2">
      {types.map(type => (
        <div key={type}>
          <button
            onClick={() => setExpandedType(expandedType === type ? null : type)}
            className="w-full flex items-center justify-between px-6 py-2.5 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
            <Link href={`/properties/${purpose}?type=${encodeURIComponent(type)}`} onClick={onClose}
              className="flex-1 text-left">{type}</Link>
            {locations[type]?.length > 0 && (
              <svg className={`w-3 h-3 text-white/40 transition-transform ${expandedType === type ? 'rotate-90' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
          {expandedType === type && locations[type]?.length > 0 && (
            <div className="pl-8 pb-1 flex flex-wrap gap-1.5 px-6">
              {locations[type].map(area => (
                <Link key={area}
                  href={`/properties/${purpose}?type=${encodeURIComponent(type)}&area=${encodeURIComponent(area)}`}
                  onClick={onClose}
                  className="text-xs bg-white/10 text-white/70 hover:bg-orange-500/30 hover:text-orange-300 px-2.5 py-1 rounded-full transition-colors">
                  {area}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function ProfileDropdown({ user, onClose, onLogout }: { user: { name: string; email: string }; onClose: () => void; onLogout: () => void }) {
  return (
    <div className="absolute top-full right-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
        <p className="font-bold text-gray-900 text-sm truncate">{user.name}</p>
        <p className="text-xs text-gray-500 truncate">{user.email}</p>
      </div>
      {[
        { href: '/profile', icon: '👤', label: 'My Profile' },
        { href: '/profile?tab=submissions', icon: '🏠', label: 'My Submissions' },
        { href: '/post-property', icon: '➕', label: 'Post a Property' },
      ].map(item => (
        <Link key={item.href} href={item.href} onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors">
          <span>{item.icon}</span>{item.label}
        </Link>
      ))}
      <div className="border-t border-gray-100">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
          <span>🚪</span> Sign Out
        </button>
      </div>
    </div>
  );
}

function PropertyDropdown({ locations, purpose, onClose }: { locations: NavLocations; purpose: string; onClose: () => void }) {
  const types = Object.keys(locations);
  const [hoveredType, setHoveredType] = useState<string | null>(types[0] ?? null);
  return (
    <div className="absolute top-full left-0 mt-2 flex bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="py-2 min-w-[200px]">
        {types.length === 0 ? (
          <p className="text-sm text-gray-400 px-4 py-3">No listings available</p>
        ) : types.map(type => (
          <div key={type} onMouseEnter={() => setHoveredType(type)}
            className={`flex items-center justify-between px-5 py-3 text-sm cursor-pointer transition-colors ${hoveredType === type ? 'bg-gray-50 text-gray-900 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>
            <Link href={`/properties/${purpose}?type=${encodeURIComponent(type)}`} onClick={onClose} className="flex-1">
              {type}
            </Link>
            {locations[type]?.length > 0 && (
              <svg className="w-3.5 h-3.5 text-gray-400 flex-shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </div>
        ))}
      </div>
      {hoveredType && locations[hoveredType]?.length > 0 && (
        <div className="py-2 min-w-[180px] border-l border-gray-100">
          {locations[hoveredType].map(area => (
            <Link key={area}
              href={`/properties/${purpose}?type=${encodeURIComponent(hoveredType)}&area=${encodeURIComponent(area)}`}
              onClick={onClose}
              className="block px-5 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors">
              {area}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function CompanyDropdown({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute top-full right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden">
      {[
        { href: '/about', icon: '🏢', label: 'About Us' },
        { href: '/team', icon: '👥', label: 'Our Team' },
        { href: '/branches', icon: '📍', label: 'Our Branches' },
        { href: '/founder', icon: '👤', label: 'Meet the Founder' },
        { href: '/terms', icon: '📄', label: 'Terms & Conditions' },
      ].map(item => (
        <Link key={item.href} href={item.href} onClick={onClose}
          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors">
          <span>{item.icon}</span>{item.label}
        </Link>
      ))}
    </div>
  );
}

function ToolsDropdown({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute top-full left-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-gray-100 py-1 overflow-hidden">
      {[
        { href: '/tools/unit-calculator', icon: '📐', label: 'Unit Calculator', desc: 'Convert Ropani, Bigha & more' },
        { href: '/tools/emi-calculator', icon: '🏦', label: 'EMI Calculator', desc: 'Calculate home loan EMI' },
      ].map(item => (
        <Link key={item.href} href={item.href} onClick={onClose}
          className="flex items-start gap-3 px-4 py-3 hover:bg-orange-50 transition-colors group">
          <span className="text-xl mt-0.5">{item.icon}</span>
          <div>
            <p className="text-sm font-semibold text-gray-800 group-hover:text-orange-600">{item.label}</p>
            <p className="text-xs text-gray-400">{item.desc}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
