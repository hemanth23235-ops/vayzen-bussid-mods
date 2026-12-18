'use client';

import React, { useEffect } from 'react';
import { siteConfig } from '@/config/site';

interface AdSlotProps {
  slotId?: string;
  format?: 'auto' | 'horizontal' | 'rectangle';
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * Policy-compliant responsive Google AdSense slot.
 * Renders only when NEXT_PUBLIC_ADSENSE_CLIENT_ID and slotId are configured.
 */
export default function AdSlot({ slotId, format = 'auto', className = '' }: AdSlotProps) {
  const clientId = siteConfig.adsenseClientId;
  const activeSlot = slotId?.trim();

  useEffect(() => {
    if (!clientId || !activeSlot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore duplicate push on strict-mode re-mount
    }
  }, [clientId, activeSlot]);

  if (!clientId || !activeSlot) {
    return null;
  }

  return (
    <div className={`w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 my-6 ${className}`}>
      <div className="rounded-2xl bg-dark-900/60 border border-dark-800/80 p-3 text-center">
        <span className="block text-[9px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">
          Advertisement
        </span>
        <ins
          className="adsbygoogle block"
          style={{ display: 'block' }}
          data-ad-client={clientId}
          data-ad-slot={activeSlot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
