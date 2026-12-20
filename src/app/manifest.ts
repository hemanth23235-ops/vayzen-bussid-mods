import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'BUSSID Mods',
    short_name: 'BUSSID Mods',
    description: siteConfig.description,
    start_url: '/?source=pwa',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait-primary',
    background_color: '#06080d',
    theme_color: '#06080d',
    categories: ['games', 'entertainment'],
    icons: [
      {
        src: '/icons/icon-192.png?v=2',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-512.png?v=2',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icons/icon-maskable-512.png?v=2',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    shortcuts: [
      {
        name: 'All BUSSID Mods',
        short_name: 'All Mods',
        description: 'Browse all verified BUSSID mods',
        url: '/mods',
        icons: [{ src: '/icons/icon-192.png?v=2', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'BUSSID Buses',
        short_name: 'Buses',
        description: 'Browse Kerala & RTC BUSSID bus mods',
        url: '/mods?category=bussid-buses',
        icons: [{ src: '/icons/icon-192.png?v=2', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'BUSSID Cars',
        short_name: 'Cars',
        description: 'Browse Mahindra Scorpio N & Innova car mods',
        url: '/mods?category=bussid-cars',
        icons: [{ src: '/icons/icon-192.png?v=2', sizes: '192x192', type: 'image/png' }],
      },
      {
        name: 'Install Guide',
        short_name: 'Guide',
        description: 'How to download & install BUSSID mods',
        url: '/readme',
        icons: [{ src: '/icons/icon-192.png?v=2', sizes: '192x192', type: 'image/png' }],
      },
    ],
  };
}
