'use client';

import React from 'react';
import { Smartphone, Download } from 'lucide-react';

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
      <button
        type="button"
        onClick={triggerAppInstallModal}
        className="web-only flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 border border-emerald-500/40 text-xs font-bold transition shadow-sm shrink-0"
        title="Install BUSSID Mods Android App"
      >
        <Smartphone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
        <span className="hidden lg:inline">Get App</span>
        <span className="lg:hidden">App</span>
      </button>
    );
  }

  if (variant === 'drawer') {
    return (
      <button
        type="button"
        onClick={triggerAppInstallModal}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-dark-950 font-black transition shadow-lg text-sm"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Download BUSSID Mods App</span>
      </button>
    );
  }

  if (variant === 'footer') {
    return (
      <button
        type="button"
        onClick={triggerAppInstallModal}
        className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-bold transition"
      >
        <Smartphone className="w-4 h-4 text-emerald-400" />
        <span>Install Android App</span>
      </button>
    );
  }

  // Hero variant
  return (
    <button
      type="button"
      onClick={triggerAppInstallModal}
      className="web-only w-full sm:w-auto px-7 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 hover:text-emerald-200 font-bold text-base flex items-center justify-center gap-2 border border-emerald-500/40 hover:border-emerald-400 transition transform hover:-translate-y-0.5 backdrop-blur-md"
    >
      <Smartphone className="w-5 h-5 text-emerald-400" />
      <span>Download App</span>
    </button>
  );
}
