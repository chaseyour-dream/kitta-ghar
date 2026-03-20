'use client';
import { usePathname } from 'next/navigation';

// On the homepage the hero is full-screen behind the transparent navbar — no spacer needed.
// On all other pages we need to push content below the fixed navbar.
export default function NavSpacer() {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return <div className="h-16" />;
}
