import { NextResponse } from 'next/server';
import { getYouTubeStats } from '@/lib/youtube';

export const dynamic = 'force-dynamic';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET() {
  const stats = await getYouTubeStats();

  return NextResponse.json(stats, {
    headers: {
      ...CORS_HEADERS,
      'Cache-Control': 'public, s-maxage=15, stale-while-revalidate=30',
    },
  });
}
