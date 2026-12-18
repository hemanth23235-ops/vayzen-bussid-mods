'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  Flame,
  Search,
  Menu,
  X,
  Bus,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import YouTubeIcon from '@/components/common/YouTubeIcon';
import InstallAppButton from '@/components/common/InstallAppButton';
import { siteConfig } from '@/config/site';
import SearchModal from '@/components/common/SearchModal';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Shortcut for Ctrl+K search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'All Mods', href: '/mods' },
    { name: 'Categories', href: '/categories' },
    { name: 'Tutorial Guide', href: '/readme' },
    { name: 'Request Mod', href: '/#mod-request-section' },
    { name: 'YouTube', href: '/#youtube-section' },
  ];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full overflow-x-clip z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-dark-950/90 backdrop-blur-md border-b border-dark-700/80 shadow-lg shadow-black/40 py-2.5 sm:py-3'
            : 'bg-dark-950/40 backdrop-blur-sm border-b border-white/5 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Left: App Back button (on subpages in app mode) + Logo */}
            <div className="flex items-center gap-2 min-w-0">
              {pathname !== '/' && (
                <button
                  onClick={() => router.back()}
                  aria-label="Go back"
                  className="app-only-flex shrink-0 items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-dark-900 border border-dark-750 text-gray-200 hover:text-brand-cyan transition active:scale-95"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}

              <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
                <div className="relative w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-brand-cyan via-brand-orange to-brand-crimson p-[2px] shadow-cyan-sm group-hover:shadow-cyan-glow transition-all duration-300 transform group-hover:scale-105 shrink-0 overflow-hidden">
                  <Image
                    src="/images/channel-avatar.jpg"
                    alt="VayZenXPlayz"
                    width={44}
                    height={44}
                    className="w-full h-full object-cover rounded-[10px] sm:rounded-[14px]"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="web-only flex items-center gap-1.5 sm:gap-2">
                    <span className="font-extrabold text-base sm:text-xl tracking-tight text-white group-hover:text-brand-cyan transition truncate">
                      VAYZEN<span className="text-brand-cyan font-black">X</span>PLAYS
                    </span>
                    <span className="hidden sm:inline-block text-[9px] font-black px-2 py-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30 uppercase tracking-widest shadow-sm shrink-0">
                      STUDIO
                    </span>
                  </div>
                  <div className="app-only-flex items-center gap-1.5 sm:gap-2">
                    <span className="font-extrabold text-base sm:text-lg tracking-tight text-white truncate">
                      BUSSID <span className="text-brand-cyan font-black">MODS</span>
                    </span>
                    <span className="text-[9px] font-black px-1.5 sm:px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 uppercase tracking-widest shrink-0">
                      APP
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                    <span className="text-[9px] sm:text-[10px] text-gray-400 font-medium tracking-wide truncate">
                      VayZenXPlays Official Hub
                    </span>
                  </div>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1.5 bg-dark-900/90 px-3 py-1.5 rounded-full border border-dark-700/80 shadow-2xl backdrop-blur-md">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 relative ${
                      active
                        ? 'text-white bg-gradient-to-r from-brand-cyan/90 to-blue-600 shadow-cyan-sm font-bold'
                        : 'text-gray-300 hover:text-white hover:bg-dark-800'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Quick Search Button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 p-2 sm:px-3 sm:py-1.5 rounded-full bg-dark-900/80 hover:bg-dark-800 text-gray-300 hover:text-white border border-dark-700/80 hover:border-brand-cyan/40 transition group text-sm"
                title="Search BUSSID mods (Ctrl + K)"
                aria-label="Search BUSSID mods"
              >
                <Search className="w-3.5 h-3.5 text-brand-cyan group-hover:scale-110 transition" />
                <span className="hidden sm:inline text-xs text-gray-400 font-medium">Search...</span>
                <kbd className="hidden lg:inline-block text-[9px] px-1.5 py-0.5 rounded bg-dark-950 text-gray-400 border border-dark-700 font-mono">
                  ⌘K
                </kbd>
              </button>

              {/* Get Android App CTA */}
              <InstallAppButton variant="navbar" />

              {/* YouTube Subscribe CTA */}
              <a
                href={siteConfig.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold shadow-md shadow-red-950/50 hover:shadow-red-600/30 transition transform hover:-translate-y-0.5"
              >
                <YouTubeIcon className="w-4 h-4 shrink-0" />
                <span>Subscribe</span>
              </a>

              {/* Mobile Menu Button (hidden in installed app mode where bottom nav is shown) */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="web-only md:hidden p-1.5 sm:p-2 rounded-lg bg-dark-850 hover:bg-dark-750 text-gray-300 hover:text-white border border-dark-700 transition"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-dark-950/95 border-b border-dark-700 px-4 pt-3 pb-6 mt-3 space-y-2 backdrop-blur-xl animate-in slide-in-from-top-4 duration-200">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive(link.href)
                    ? 'bg-gradient-to-r from-brand-cyan to-blue-600 text-dark-950 font-black shadow-cyan-sm'
                    : 'text-gray-300 hover:bg-dark-800 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-3 border-t border-dark-800 flex flex-col gap-2">
              <div onClick={() => setMobileMenuOpen(false)}>
                <InstallAppButton variant="drawer" />
              </div>

              <a
                href={siteConfig.subscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold transition shadow-lg"
              >
                <YouTubeIcon className="w-5 h-5 shrink-0" />
                <span>Subscribe to {siteConfig.channelName}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
