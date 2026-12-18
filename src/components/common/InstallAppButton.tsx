'use client';

import React from 'react';
import { Smartphone, Download } from 'lucide-react';

export const APK_DOWNLOAD_URL = '/downloads/bussid-mods.apk';

interface InstallAppButtonProps {
  variant?: 'hero' | 'navbar' | 'drawer' | 'footer';
}

export function triggerAppInstallModal() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('vxp-install-app'));
  }
}

export default function InstallAppButton({ variant = 'hero' }: InstallAppButtonProps) {
  if (variant === 'navbar') {
    return (
      <a
        href={APK_DOWNLOAD_URL}
        download="BUSSID-Mods.apk"
        className="web-only flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/40 text-xs font-bold transition shadow-sm shrink-0"
        title="Download BUSSID Mods Android APK (3.8 MB)"
      >
        <Download className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span className="hidden lg:inline">Download APK</span>
        <span className="lg:hidden">APK</span>
      </a>
    );
  }

  if (variant === 'drawer') {
    return (
      <a
        href={APK_DOWNLOAD_URL}
        download="BUSSID-Mods.apk"
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-dark-950 font-black transition shadow-lg text-sm"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Download BUSSID Mods APK (3.8 MB)</span>
      </a>
    );
  }

  if (variant === 'footer') {
    return (
      <a
        href={APK_DOWNLOAD_URL}
        download="BUSSID-Mods.apk"
        className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition"
      >
        <Smartphone className="w-4 h-4 text-emerald-400" />
        <span>Download Android APK (3.8 MB)</span>
      </a>
    );
  }

  // Hero variant
  return (
    <a
      href={APK_DOWNLOAD_URL}
      download="BUSSID-Mods.apk"
      className="web-only w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 font-bold text-base flex items-center justify-center gap-2 border border-emerald-500/40 hover:border-emerald-400 transition transform hover:-translate-y-0.5 backdrop-blur-md"
    >
      <Download className="w-5 h-5 text-emerald-400" />
      <span>Download APK</span>
      <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-200">
        3.8 MB
      </span>
    </a>
  );
}
