import { NextResponse } from 'next/server';
import { getYouTubeStats } from '@/lib/youtube';

export const dynamic = 'force-dynamic';

export async function GET() {
  const stats = await getYouTubeStats();

  return NextResponse.json(stats, {
    headers: {
      'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30',
    },
  });
}
