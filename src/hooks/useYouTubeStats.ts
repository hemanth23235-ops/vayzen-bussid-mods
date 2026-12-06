'use client';

import { useState, useEffect } from 'react';
import { YouTubeStats } from '@/types';
import { siteConfig } from '@/config/site';

const DEFAULT_STATS: YouTubeStats = {
  subscribersCount: siteConfig.subscribersCount ?? 358,
  subscribersCountText: siteConfig.subscribersCountText || '358',
  videosCount: siteConfig.videosCount ?? 249,
  videosCountText: siteConfig.videosCountText || '249 Videos',
  subscriberGoal: siteConfig.subscriberGoal ?? 500,
  channelId: siteConfig.channelId || 'UC5qvdLGfoB6SetK_Fsq-SGA',
  isLiveFetched: false,
  updatedAt: '',
};

/**
 * Keeps YouTube subscriber & video counts automatically synchronized on the client.
 * Initializes with SSR stats, then polls `/api/youtube-stats` every 30s while visible.
 */
export function useYouTubeStats(initialStats?: YouTubeStats): YouTubeStats {
  const [stats, setStats] = useState<YouTubeStats>(initialStats || DEFAULT_STATS);

  useEffect(() => {
    let active = true;

    const fetchLatest = async () => {
      try {
        const res = await fetch('/api/youtube-stats', { cache: 'no-store' });
        if (!res.ok) return;
        const data: YouTubeStats = await res.json();
        if (active && data && (data.subscribersCount > 0 || data.videosCount > 0)) {
          setStats(data);
        }
      } catch {
        // Keep displaying latest known stats if offline
      }
    };

    // Fetch immediately on client mount so even cached pages reflect newest counts
    fetchLatest();

    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchLatest();
      }
    }, 30000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  return stats;
}
