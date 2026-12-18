import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import FeaturedModsSection from '@/components/home/FeaturedModsSection';
import CategorySection from '@/components/home/CategorySection';
import YouTubeSection from '@/components/home/YouTubeSection';
import ModRequestSection from '@/components/home/ModRequestSection';
import AdSlot from '@/components/common/AdSlot';
import { getFeaturedMods } from '@/lib/mods';
import { getYouTubeStats } from '@/lib/youtube';
import { siteConfig } from '@/config/site';

export const revalidate = 30; // ISR cache update every 30s

export default async function HomePage() {
  const [featuredMods, youtubeStats] = await Promise.all([
    getFeaturedMods(),
    getYouTubeStats(30),
  ]);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      '@type': 'Organization',
      name: siteConfig.channelName,
      url: siteConfig.channelUrl,
      sameAs: [siteConfig.channelUrl, siteConfig.discordUrl],
    },
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {/* Hero Section */}
      <HeroSection initialStats={youtubeStats} />

      {/* Featured Mods Showcase */}
      <FeaturedModsSection mods={featuredMods} />

      {/* Game Categories */}
      <CategorySection />

      {/* Responsive Ad Slot (renders once AdSense slot ID is configured) */}
      <AdSlot slotId={process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME} format="horizontal" />

      {/* Subscriber Community Mod Request Form */}
      <ModRequestSection />

      {/* YouTube Channel & Video Showcase */}
      <YouTubeSection initialStats={youtubeStats} />
    </div>
  );
}
