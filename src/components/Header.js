"use client";

import Link from 'next/link';
import { Menu, Sun, Moon } from 'lucide-react';
import { useTheme } from './Layout';
import { SITE_NAME } from '@/lib/tools-catalog';

export default function Header({ toggleSidebar }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={toggleSidebar} aria-label="Toggle sidebar">
          <Menu size={24} />
        </button>
        <Link href="/" className="logo">
          <span>{SITE_NAME}</span>
        </Link>
      </div>
      <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link
          href="/directory"
          style={{
            fontSize: '0.84rem',
            fontWeight: 600,
            color: 'var(--accent-color, #1A73E8)',
            textDecoration: 'none',
            padding: '6px 10px',
            borderRadius: '6px',
          }}
        >
          Open Source Directory
        </Link>
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}
