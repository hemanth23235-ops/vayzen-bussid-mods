import { NextResponse } from 'next/server';
import { isUserAdmin } from '@/lib/auth';
import { isGitHubConfigured } from '@/lib/github';

export async function GET() {
  const isAdmin = await isUserAdmin();
  return NextResponse.json({
    authenticated: isAdmin,
    githubConfigured: isGitHubConfigured(),
  });
}
