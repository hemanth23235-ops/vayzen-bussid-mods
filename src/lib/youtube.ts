import { siteConfig } from '@/config/site';
import { YouTubeStats } from '@/types';

const SUBSCRIBER_MILESTONES = [500, 1000, 2000, 5000, 10000, 25000, 50000, 100000];

/**
 * Computes the next subscriber milestone strictly greater than currentCount.
 */
export function getNextSubscriberGoal(currentCount: number): number {
  for (const milestone of SUBSCRIBER_MILESTONES) {
    if (currentCount < milestone) return milestone;
  }
  return Math.ceil((currentCount + 10000) / 10000) * 10000;
}

/**
 * Parses a YouTube formatted count string (e.g. "358 subscribers", "1.2K", "249 videos") into a number.
 */
export function parseCompactCount(raw: string): number {
  const cleaned = raw.replace(/,/g, '').trim();
  const match = cleaned.match(/(\d+(?:\.\d+)?)\s*([KMB])?/i);
  if (!match) return 0;
  const num = parseFloat(match[1]);
  const suffix = (match[2] || '').toUpperCase();
  if (suffix === 'K') return Math.round(num * 1_000);
  if (suffix === 'M') return Math.round(num * 1_000_000);
  if (suffix === 'B') return Math.round(num * 1_000_000_000);
  return Math.round(num);
}

/**
 * Formats a raw subscriber label like "358 subscribers" -> "358" or "1.2K subscribers" -> "1.2K".
 */
function formatSubscriberDisplay(rawText: string, numericCount: number): string {
  const token = rawText.replace(/\s*subscribers?/i, '').trim();
  return token || numericCount.toLocaleString('en-US');
}

export function getFallbackYouTubeStats(): YouTubeStats {
  const subCount = siteConfig.subscribersCount ?? 358;
  const vidCount = siteConfig.videosCount ?? 249;
  return {
    subscribersCount: subCount,
    subscribersCountText: siteConfig.subscribersCountText || String(subCount),
    videosCount: vidCount,
    videosCountText: siteConfig.videosCountText || `${vidCount} Videos`,
    subscriberGoal: getNextSubscriberGoal(subCount),
    channelId: siteConfig.channelId || 'UC5qvdLGfoB6SetK_Fsq-SGA',
    isLiveFetched: false,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Fetches live subscriber and video counts using the YouTube Data API v3 (if key provided)
 * or directly from the public YouTube channel page without requiring any API key.
 */
export async function getYouTubeStats(revalidateSeconds = 0): Promise<YouTubeStats> {
  const fallback = getFallbackYouTubeStats();
  const channelId = process.env.YOUTUBE_CHANNEL_ID || fallback.channelId;
  const apiKey = process.env.YOUTUBE_API_KEY;
  const fetchCacheOptions: RequestInit =
    revalidateSeconds > 0
      ? { next: { revalidate: revalidateSeconds } }
      : { cache: 'no-store' };

  // Strategy 1: Official YouTube Data API v3 (if YOUTUBE_API_KEY is configured)
  if (apiKey && channelId) {
    try {
      const apiUrl = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${encodeURIComponent(
        channelId
      )}&key=${encodeURIComponent(apiKey)}`;
      const res = await fetch(apiUrl, {
        ...fetchCacheOptions,
        signal: AbortSignal.timeout(5000),
      });
      if (res.ok) {
        const json = await res.json();
        const stats = json?.items?.[0]?.statistics;
        if (stats) {
          const subs = parseInt(stats.subscriberCount || '0', 10);
          const vids = parseInt(stats.videoCount || '0', 10);
          if (subs > 0 || vids > 0) {
            return {
              subscribersCount: subs || fallback.subscribersCount,
              subscribersCountText: (subs || fallback.subscribersCount).toLocaleString('en-US'),
              videosCount: vids || fallback.videosCount,
              videosCountText: `${(vids || fallback.videosCount).toLocaleString('en-US')} Videos`,
              subscriberGoal: getNextSubscriberGoal(subs || fallback.subscribersCount),
              channelId,
              isLiveFetched: true,
              updatedAt: new Date().toISOString(),
            };
          }
        }
      }
    } catch {
      // Fall through to public channel fetch
    }
  }

  // Strategy 2: Zero-config live parse from public YouTube channel page
  try {
    const res = await fetch(siteConfig.channelUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
        Cookie: 'SOCS=CAI;',
      },
      ...fetchCacheOptions,
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      return fallback;
    }

    const html = await res.text();
    let subTextRaw = '';
    let vidTextRaw = '';

    const ytInitialMatch = html.match(/var ytInitialData = (\{.*?\});<\/script>/);
    if (ytInitialMatch) {
      try {
        const data = JSON.parse(ytInitialMatch[1]);
        const metadataRows =
          data?.header?.pageHeaderRenderer?.content?.pageHeaderViewModel?.metadata
            ?.contentMetadataViewModel?.metadataRows || [];

        for (const row of metadataRows) {
          for (const part of row?.metadataParts || []) {
            const content: string = part?.text?.content || '';
            if (/subscriber/i.test(content)) subTextRaw = content;
            if (/video/i.test(content)) vidTextRaw = content;
          }
        }

        // Legacy YouTube header structure fallback
        if (!subTextRaw) {
          subTextRaw = data?.header?.c4TabbedHeaderRenderer?.subscriberCountText?.simpleText || '';
        }
      } catch {
        // Fallback to regex matching below
      }
    }

    if (!subTextRaw) {
      const subMatch = html.match(/"content":"(\d+(?:[.,]\d+)?[KMB]?\s+subscribers?)"/i);
      if (subMatch) subTextRaw = subMatch[1];
    }
    if (!vidTextRaw) {
      const vidMatch = html.match(/"content":"(\d+(?:,\d+)*\s+videos?)"/i);
      if (vidMatch) vidTextRaw = vidMatch[1];
    }

    const parsedSubs = subTextRaw ? parseCompactCount(subTextRaw) : 0;
    const parsedVids = vidTextRaw ? parseCompactCount(vidTextRaw) : 0;

    if (parsedSubs > 0 || parsedVids > 0) {
      const finalSubs = parsedSubs > 0 ? parsedSubs : fallback.subscribersCount;
      const finalVids = parsedVids > 0 ? parsedVids : fallback.videosCount;
      return {
        subscribersCount: finalSubs,
        subscribersCountText: subTextRaw
          ? formatSubscriberDisplay(subTextRaw, finalSubs)
          : fallback.subscribersCountText,
        videosCount: finalVids,
        videosCountText: `${finalVids.toLocaleString('en-US')} Videos`,
        subscriberGoal: getNextSubscriberGoal(finalSubs),
        channelId,
        isLiveFetched: true,
        updatedAt: new Date().toISOString(),
      };
    }
  } catch {
    // Graceful fallback if offline or timed out
  }

  return fallback;
}
