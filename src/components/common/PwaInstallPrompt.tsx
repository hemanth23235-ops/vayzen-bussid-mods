'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Download, X, Smartphone, Share } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'vxp_pwa_dismissed_at';
const DISMISS_DAYS = 7;

export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Register service worker for PWA installability
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    // Never show if already running inside installed standalone app
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) return;

    // Respect recent user dismissal
    try {
      const dismissedAt = localStorage.getItem(DISMISS_KEY);
      if (dismissedAt) {
        const elapsedDays = (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60 * 24);
        if (elapsedDays < DISMISS_DAYS) return;
      }
    } catch {
      // Ignore storage errors
    }

    const ua = window.navigator.userAgent;
    const iosDevice = /iPad|iPhone|iPod/.test(ua) && !(window as Window & { MSStream?: unknown }).MSStream;
    setIsIos(iosDevice);

    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      timer = setTimeout(() => setShowBanner(true), 2500);
    };

    const handleAppInstalled = () => {
      setShowBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Show gentle iOS Add-to-Home-Screen hint on mobile Safari
    if (iosDevice) {
      timer = setTimeout(() => setShowBanner(true), 4000);
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setShowBanner(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // Ignore storage errors
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    setInstalling(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setShowBanner(false);
      }
      setDeferredPrompt(null);
    } catch {
      // Ignore prompt cancellation
    } finally {
      setInstalling(false);
    }
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 animate-in slide-in-from-bottom-5 duration-300">
      <div className="relative rounded-2xl bg-dark-900/95 backdrop-blur-xl border border-brand-cyan/40 p-4 shadow-2xl shadow-black/70">
        <button
          onClick={handleDismiss}
          aria-label="Close install banner"
          className="absolute top-2.5 right-2.5 p-1 rounded-lg text-gray-400 hover:text-white hover:bg-dark-800 transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3.5 pr-6">
          <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-brand-cyan/40 shrink-0 shadow-cyan-sm">
            <Image
              src="/icons/icon-192.png"
              alt="VayZenXPlays App"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>

          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30">
                OFFICIAL APP
              </span>
            </div>
            <h4 className="text-sm font-extrabold text-white leading-tight">
              Install VayZenXPlays Mods
            </h4>
            <p className="text-[11px] text-gray-400 leading-snug">
              {isIos && !deferredPrompt
                ? 'Tap Share below, then select "Add to Home Screen" for 1-tap BUSSID mod access.'
                : 'Add to your Android home screen for fast 1-tap BUSSID mod downloads & alerts.'}
            </p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          {deferredPrompt ? (
            <button
              onClick={handleInstallClick}
              disabled={installing}
              className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-brand-cyan to-blue-600 hover:from-cyan-300 hover:to-blue-500 text-dark-950 font-black text-xs flex items-center justify-center gap-2 shadow-cyan-sm transition active:scale-[0.98]"
            >
              <Download className="w-4 h-4" />
              <span>{installing ? 'Installing...' : 'Install Android App'}</span>
            </button>
          ) : (
            <div className="flex-1 py-2 px-3 rounded-xl bg-dark-850 border border-dark-700 text-xs text-gray-200 flex items-center justify-center gap-2">
              {isIos ? <Share className="w-4 h-4 text-brand-cyan" /> : <Smartphone className="w-4 h-4 text-brand-cyan" />}
              <span>Tap Share &rarr; Add to Home Screen</span>
            </div>
          )}

          <button
            onClick={handleDismiss}
            className="py-2.5 px-3 rounded-xl bg-dark-850 hover:bg-dark-800 text-gray-400 hover:text-white text-xs font-semibold border border-dark-750 transition"
          >
            Later
          </button>
        </div>
      </div>
    </div>
  );
}
