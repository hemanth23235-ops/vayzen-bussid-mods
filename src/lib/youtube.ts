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

function extractCountsFromInitialData(data: any): { subTextRaw: string; vidTextRaw: string } {
  let subTextRaw = '';
  let vidTextRaw = '';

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

  if (!subTextRaw) {
    subTextRaw = data?.header?.c4TabbedHeaderRenderer?.subscriberCountText?.simpleText || '';
  }

  return { subTextRaw, vidTextRaw };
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
    source: 'fallback',
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Fetches live subscriber and video counts using:
 * 1) YouTube Data API v3 (if YOUTUBE_API_KEY is configured)
 * 2) YouTube Innertube JSON endpoint
 * 3) Public YouTube channel HTML fallback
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
              source: 'youtube-api-v3',
              updatedAt: new Date().toISOString(),
            };
          }
        }
      }
    } catch {
      // Fall through to Strategy 2
    }
  }

  // Strategy 2: YouTube Innertube browse JSON API (zero API key required)
  try {
    const res = await fetch('https://www.youtube.com/youtubei/v1/browse', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
      body: JSON.stringify({
        context: {
          client: {
            clientName: 'WEB',
            clientVersion: '2.20240726.00.00',
            hl: 'en',
            gl: 'US',
          },
        },
        browseId: channelId,
      }),
      ...fetchCacheOptions,
      signal: AbortSignal.timeout(6000),
    });

    if (res.ok) {
      const data = await res.json();
      const { subTextRaw, vidTextRaw } = extractCountsFromInitialData(data);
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
          source: 'innertube',
          updatedAt: new Date().toISOString(),
        };
      }
    }
  } catch {
    // Fall through to Strategy 3
  }

  // Strategy 3: Public YouTube channel HTML fallback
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

    if (res.ok) {
      const html = await res.text();
      let subTextRaw = '';
      let vidTextRaw = '';

      const ytInitialMatch = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
      if (ytInitialMatch) {
        try {
          const data = JSON.parse(ytInitialMatch[1]);
          ({ subTextRaw, vidTextRaw } = extractCountsFromInitialData(data));
        } catch {
          // Regex fallback below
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
          source: 'html',
          updatedAt: new Date().toISOString(),
        };
      }
    }
  } catch {
    // Return fallback
  }

  return fallback;
}
