import { NextRequest, NextResponse } from 'next/server';
import { isUserAdmin } from '@/lib/auth';
import { slugify } from '@/lib/utils';
import { commitFileToGitHub, isGitHubConfigured } from '@/lib/github';
import fs from 'fs';
import path from 'path';

const ALLOWED_TYPES: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

export async function POST(req: NextRequest) {
  const isAdmin = await isUserAdmin();
  if (!isAdmin) {
    return NextResponse.json(
      { success: false, message: 'Unauthorized. Admin login required.' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { slug, base64Data, mimeType } = body as {
      slug?: string;
      base64Data?: string;
      mimeType?: string;
    };

    if (!base64Data || !mimeType) {
      return NextResponse.json(
        { success: false, message: 'Image data and mimeType are required.' },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[mimeType.toLowerCase()];
    if (!ext) {
      return NextResponse.json(
        { success: false, message: 'Only JPG, PNG, and WEBP images are supported.' },
        { status: 400 }
      );
    }

    const cleanBase64 = base64Data.replace(/^data:image\/\w+;base64,/, '');
    if (cleanBase64.length > 6 * 1024 * 1024) {
      return NextResponse.json(
        { success: false, message: 'Image file is too large (max ~4.5 MB).' },
        { status: 400 }
      );
    }

    const safeSlug = slugify(slug || `mod-${Date.now()}`) || `mod-${Date.now()}`;
    const filename = `${safeSlug}.${ext}`;
    const relativeRepoPath = `public/images/mods/${filename}`;
    const publicUrl = `/images/mods/${filename}`;

    // Save locally when running on writable filesystem
    let savedLocally = false;
    try {
      const targetDir = path.join(process.cwd(), 'public', 'images', 'mods');
      if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, filename), Buffer.from(cleanBase64, 'base64'));
      savedLocally = true;
    } catch {
      // Expected on Vercel read-only serverless runtime
    }

    // Commit directly to GitHub so Vercel serves it live permanently
    let githubCommitted = false;
    if (isGitHubConfigured()) {
      const ghRes = await commitFileToGitHub({
        filePath: relativeRepoPath,
        base64Content: cleanBase64,
        commitMessage: `chore(admin): upload thumbnail ${filename}`,
      });
      githubCommitted = ghRes.success;
      if (!ghRes.success && !savedLocally) {
        return NextResponse.json(
          { success: false, message: ghRes.error || 'Failed to upload thumbnail to GitHub.' },
          { status: 500 }
        );
      }
    } else if (!savedLocally) {
      return NextResponse.json(
        {
          success: false,
          message:
            'GITHUB_TOKEN is not set in Vercel. Add GITHUB_TOKEN to upload images directly from your phone, or paste a direct image URL.',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      thumbnailUrl: publicUrl,
      githubCommitted,
      message: githubCommitted
        ? 'Thumbnail uploaded & committed to GitHub!'
        : 'Thumbnail saved locally!',
    });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: err?.message || 'Thumbnail upload failed' },
      { status: 500 }
    );
  }
}
