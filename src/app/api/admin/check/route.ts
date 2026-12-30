import { NextResponse } from 'next/server';
import { isUserAdmin } from '@/lib/auth';
import { isGitHubConfigured } from '@/lib/github';
import { isDiscordConfigured } from '@/lib/discord';

export async function GET() {
  const isAdmin = await isUserAdmin();
  return NextResponse.json({
    authenticated: isAdmin,
    githubConfigured: isGitHubConfigured(),
    discordConfigured: isDiscordConfigured(),
  });
}
