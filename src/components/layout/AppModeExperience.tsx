'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Home, Bus, Layers3, BookOpen, PlayCircle } from 'lucide-react';

const APP_SESSION_KEY = 'bussid_mods_app_mode';
const SPLASH_SHOWN_KEY = 'bussid_mods_splash_shown';

export default function AppModeExperience() {
  const [isAppMode, setIsAppMode] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const fromPwaUrl = urlParams.get('source') === 'pwa';
    const fromTwaApp = document.referrer.startsWith('android-app://');
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    let storedAppMode = false;
    try {
      storedAppMode = sessionStorage.getItem(APP_SESSION_KEY) === '1';
      if (isStandalone || fromPwaUrl || fromTwaApp) {
        sessionStorage.setItem(APP_SESSION_KEY, '1');
      }
    } catch {
      // Ignore storage failures
    }

    const activeAppMode = isStandalone || fromPwaUrl || fromTwaApp || storedAppMode;
    setIsAppMode(activeAppMode);

    if (activeAppMode) {
      document.documentElement.classList.add('is-app-mode');

      try {
        if (!sessionStorage.getItem(SPLASH_SHOWN_KEY)) {
          sessionStorage.setItem(SPLASH_SHOWN_KEY, '1');
          setShowSplash(true);
          const timer = setTimeout(() => setShowSplash(false), 900);
          return () => clearTimeout(timer);
        }
      } catch {
        // Ignore storage failures
      }
    } else {
      document.documentElement.classList.remove('is-app-mode');
    }
  }, [pathname]);

  if (!isAppMode) return null;

  const tabs = [
    { name: 'Home', href: '/', icon: Home, match: (p: string) => p === '/' },
    { name: 'Mods', href: '/mods', icon: Bus, match: (p: string) => p.startsWith('/mods') },
    {
      name: 'Categories',
      href: '/categories',
      icon: Layers3,
      match: (p: string) => p.startsWith('/categories'),
    },
    { name: 'Guide', href: '/readme', icon: BookOpen, match: (p: string) => p.startsWith('/readme') },
    { name: 'Videos', href: '/#youtube-section', icon: PlayCircle, match: () => false },
  ];

  return (
    <>
      {/* Native App Launch Splash Screen */}
      {showSplash && (
        <div className="fixed inset-0 z-[100] bg-dark-950 flex flex-col items-center justify-center gap-5 px-6 animate-out fade-out duration-300">
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-tr from-brand-cyan via-brand-orange to-brand-crimson p-[3px] shadow-cyan-glow">
            <div className="relative w-full h-full rounded-[21px] overflow-hidden bg-dark-950">
              <Image
                src="/icons/icon-192.png"
                alt="BUSSID Mods"
                fill
                sizes="96px"
                className="object-cover"
                priority
              />
            </div>
          </div>
          <div className="text-center space-y-1">
            <h1 className="text-2xl font-black tracking-tight text-white uppercase">
              BUSSID <span className="text-brand-cyan">MODS</span>
            </h1>
            <p className="text-xs text-gray-400 font-medium">Powered by VayZenXPlays</p>
          </div>
          <div className="w-40 h-1.5 rounded-full bg-dark-850 overflow-hidden border border-dark-750">
            <div className="h-full w-full bg-gradient-to-r from-brand-cyan to-blue-500 animate-pulse rounded-full" />
          </div>
        </div>
      )}

      {/* Native Android Bottom Navigation Bar */}
      <nav
        aria-label="App bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-50 bg-dark-950/95 backdrop-blur-xl border-t border-dark-750/90 shadow-[0_-8px_30px_rgba(0,0,0,0.6)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="max-w-lg mx-auto grid grid-cols-5 h-16">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = tab.match(pathname);
            return (
              <Link
                key={tab.name}
                href={tab.href}
                className={`flex flex-col items-center justify-center gap-1 transition-all relative ${
                  active ? 'text-brand-cyan' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                {active && (
                  <span className="absolute top-0 w-8 h-0.5 rounded-full bg-brand-cyan shadow-[0_0_10px_#00e5ff]" />
                )}
                <Icon className={`w-5 h-5 ${active ? 'scale-110' : ''} transition-transform`} />
                <span className="text-[10px] font-bold tracking-wide">{tab.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
