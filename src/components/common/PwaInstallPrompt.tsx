'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Download, X, Smartphone, Share, MoreVertical, ExternalLink, CheckCircle2 } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'vxp_pwa_dismissed_at';
const DISMISS_DAYS = 7;

export default function PwaInstallPrompt() {
  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const [hasNativePrompt, setHasNativePrompt] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [installedJustNow, setInstalledJustNow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let swRegistration: ServiceWorkerRegistration | null = null;
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js', { updateViaCache: 'none' })
        .then((reg) => {
          swRegistration = reg;
          reg.update().catch(() => {});
        })
        .catch(() => {});
    }

    const handleVisibilityCheck = () => {
      if (document.visibilityState === 'visible' && swRegistration) {
        swRegistration.update().catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityCheck);

    const ua = window.navigator.userAgent;
    const iosDevice = /iPad|iPhone|iPod/.test(ua) && !(window as Window & { MSStream?: unknown }).MSStream;
    setIsIos(iosDevice);

    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      document.referrer.startsWith('android-app://') ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      deferredPromptRef.current = e as BeforeInstallPromptEvent;
      setHasNativePrompt(true);

      if (!isStandalone) {
        try {
          const dismissedAt = localStorage.getItem(DISMISS_KEY);
          if (dismissedAt && (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60 * 24) < DISMISS_DAYS) {
            return;
          }
        } catch {
          // Ignore storage errors
        }
        timer = setTimeout(() => setShowBanner(true), 2500);
      }
    };

    const handleAppInstalled = () => {
      setShowBanner(false);
      setShowModal(false);
      setHasNativePrompt(false);
      deferredPromptRef.current = null;
      setInstalledJustNow(true);
    };

    const handleManualTrigger = async () => {
      if (deferredPromptRef.current) {
        setInstalling(true);
        try {
          await deferredPromptRef.current.prompt();
          const choice = await deferredPromptRef.current.userChoice;
          if (choice.outcome === 'accepted') {
            setShowBanner(false);
            setShowModal(false);
          }
          deferredPromptRef.current = null;
          setHasNativePrompt(false);
        } catch {
          setShowModal(true);
        } finally {
          setInstalling(false);
        }
      } else {
        setShowModal(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    window.addEventListener('vxp-install-app', handleManualTrigger);

    if (iosDevice && !isStandalone) {
      try {
        const dismissedAt = localStorage.getItem(DISMISS_KEY);
        if (!dismissedAt || (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60 * 24) >= DISMISS_DAYS) {
          timer = setTimeout(() => setShowBanner(true), 4000);
        }
      } catch {
        // Ignore storage errors
      }
    }

    return () => {
      if (timer) clearTimeout(timer);
      document.removeEventListener('visibilitychange', handleVisibilityCheck);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      window.removeEventListener('vxp-install-app', handleManualTrigger);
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
    const promptEvent = deferredPromptRef.current;
    if (!promptEvent) {
      setShowModal(true);
      return;
    }
    setInstalling(true);
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice.outcome === 'accepted') {
        setShowBanner(false);
        setShowModal(false);
      }
      deferredPromptRef.current = null;
      setHasNativePrompt(false);
    } catch {
      // Ignore cancellation
    } finally {
      setInstalling(false);
    }
  };

  return (
    <>
      {/* Floating Bottom Install Banner */}
      {showBanner && !showModal && (
        <div className="web-only fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 animate-in slide-in-from-bottom-5 duration-300">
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
                  alt="BUSSID Mods App"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>

              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-cyan/15 text-brand-cyan border border-brand-cyan/30">
                    ANDROID APP
                  </span>
                </div>
                <h4 className="text-sm font-extrabold text-white leading-tight">
                  Install BUSSID Mods
                </h4>
                <p className="text-[11px] text-gray-400 leading-snug">
                  {isIos && !hasNativePrompt
                    ? 'Tap Share below, then select "Add to Home Screen" for the BUSSID Mods app.'
                    : 'Get the standalone BUSSID Mods app with bottom navigation & 1-tap downloads.'}
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              {!isIos ? (
                <a
                  href="/downloads/bussid-mods.apk"
                  download="BUSSID-Mods.apk"
                  onClick={() => setShowBanner(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-dark-950 font-black text-xs flex items-center justify-center gap-2 shadow-lg transition active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download APK (3.8 MB)</span>
                </a>
              ) : (
                <button
                  onClick={() => setShowModal(true)}
                  className="flex-1 py-2 px-3 rounded-xl bg-dark-850 border border-dark-700 text-xs text-gray-200 flex items-center justify-center gap-2"
                >
                  <Share className="w-4 h-4 text-brand-cyan" />
                  <span>How to Install App</span>
                </button>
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
      )}

      {/* Manual Install Instructions Modal (when Download App button is clicked) */}
      {showModal && (
        <div
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-dark-900 border border-brand-cyan/40 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-dark-850 text-gray-400 hover:text-white border border-dark-750 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3.5">
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-brand-cyan/40 shrink-0 shadow-cyan-sm">
                <Image
                  src="/icons/icon-192.png"
                  alt="BUSSID Mods"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  FREE APP • NO PLAY STORE NEEDED
                </span>
                <h3 className="text-lg font-extrabold text-white mt-1">
                  Install BUSSID Mods App
                </h3>
              </div>
            </div>

            {installedJustNow ? (
              <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>BUSSID Mods is installed! Look for the app icon on your home screen.</span>
              </div>
            ) : isIos ? (
              <div className="space-y-3 text-xs text-gray-300 bg-dark-950/80 border border-dark-800 rounded-2xl p-4">
                <p className="font-bold text-white flex items-center gap-2">
                  <Share className="w-4 h-4 text-brand-cyan" />
                  iPhone / iPad (Safari):
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li>Tap the <strong>Share</strong> icon at the bottom of Safari.</li>
                  <li>Scroll down and tap <strong>&quot;Add to Home Screen&quot;</strong>.</li>
                  <li>Tap <strong>Add</strong> — the <strong>BUSSID Mods</strong> app icon appears!</li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3 text-xs text-gray-300 bg-dark-950/80 border border-dark-800 rounded-2xl p-4">
                <p className="font-bold text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-brand-cyan" />
                  Android Phone (Google Chrome):
                </p>
                <ol className="list-decimal list-inside space-y-2 text-gray-300">
                  <li>
                    If you opened this from YouTube or Instagram, tap{' '}
                    <MoreVertical className="w-3.5 h-3.5 inline text-gray-400" /> and choose{' '}
                    <strong>Open in Chrome</strong> <ExternalLink className="w-3 h-3 inline text-brand-cyan" />.
                  </li>
                  <li>
                    In Chrome, tap the top-right <MoreVertical className="w-3.5 h-3.5 inline text-brand-cyan" />{' '}
                    menu -> <strong>&quot;Install app&quot;</strong> (or <strong>&quot;Add to Home screen&quot;</strong>).
                  </li>
                  <li>
                    Tap <strong>Install</strong> — <strong>BUSSID Mods</strong> installs directly to your phone!
                  </li>
                </ol>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              {hasNativePrompt && (
                <button
                  onClick={handleInstallClick}
                  disabled={installing}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-brand-cyan to-blue-600 text-dark-950 font-black text-xs flex items-center justify-center gap-2 shadow-cyan-sm"
                >
                  <Download className="w-4 h-4" />
                  <span>{installing ? 'Installing...' : 'Install Now'}</span>
                </button>
              )}
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 px-4 rounded-xl bg-dark-850 hover:bg-dark-800 text-gray-200 font-bold text-xs border border-dark-750 transition"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
