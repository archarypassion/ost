'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
import { SITE_NAME } from '@/lib/tools-catalog';

function navCurrent(pathname, href) {
  if (href === '/') {
    return pathname === '/' || pathname.startsWith('/tools') ? 'page' : undefined;
  }
  if (href === '/sectors') {
    return pathname.startsWith('/sectors') ? 'page' : undefined;
  }
  return pathname === href ? 'page' : undefined;
}

function subscribeTheme(callback) {
  window.addEventListener('ost-theme-change', callback);
  return () => window.removeEventListener('ost-theme-change', callback);
}

function getThemeSnapshot() {
  return document.documentElement.getAttribute('data-theme') || 'light';
}

function getServerThemeSnapshot() {
  return 'light';
}

export default function LandingSiteNav() {
  const pathname = usePathname() || '';
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    window.dispatchEvent(new Event('ost-theme-change'));
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
    window.dispatchEvent(new Event('ost-theme-change'));
  };

  return (
    <nav className="landing-nav">
      <div className="landing-nav-left">
        <Link href="/" className="landing-brand">
          <span className="landing-brand-badge">AI</span>
          <span>{SITE_NAME}</span>
        </Link>
        <div className="landing-nav-links">
          <Link href="/" aria-current={navCurrent(pathname, '/')}>
            50 AI Tools
          </Link>
          <Link href="/sectors" aria-current={navCurrent(pathname, '/sectors')}>
            Sectors
          </Link>
          <Link href="/alternatives" aria-current={navCurrent(pathname, '/alternatives')}>
            Alternatives
          </Link>
          <Link href="/stacks" aria-current={navCurrent(pathname, '/stacks')}>
            AI Stacks
          </Link>
          <Link href="/about" aria-current={navCurrent(pathname, '/about')}>
            About
          </Link>
        </div>
      </div>
      <div className="landing-nav-right">
        <button
          type="button"
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <Link href="/sectors/huggingface-ecosystem" className="nav-cta">
          Hugging Face Hub
        </Link>
      </div>
    </nav>
  );
}
