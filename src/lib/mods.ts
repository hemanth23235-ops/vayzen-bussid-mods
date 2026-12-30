import { ModItem } from '@/types';
import defaultMods from '@/data/mods.json';
import { isGitHubConfigured, saveModsToGitHub } from '@/lib/github';
import { notifyDiscordNewMod } from '@/lib/discord';
import fs from 'fs';
import path from 'path';

const DATA_FILE_PATH = path.join(process.cwd(), 'src', 'data', 'mods.json');

// In-memory cache for fast reads and runtime mutation resilience
let inMemoryMods: ModItem[] = (defaultMods as ModItem[]) || [];

export async function getAllMods(): Promise<ModItem[]> {
  try {
    if (fs.existsSync(DATA_FILE_PATH)) {
      const fileData = fs.readFileSync(DATA_FILE_PATH, 'utf-8');
      const parsed = JSON.parse(fileData);
      if (Array.isArray(parsed)) {
        inMemoryMods = parsed;
        return parsed;
      }
    }
  } catch (error) {
    console.warn('Could not read from disk directly, using in-memory mods list:', error);
  }
  return inMemoryMods;
}

export async function getModBySlug(slug: string): Promise<ModItem | null> {
  const mods = await getAllMods();
  return mods.find((m) => m.slug === slug || m.id === slug) || null;
}

export async function getFeaturedMods(): Promise<ModItem[]> {
  const mods = await getAllMods();
  return mods.filter((m) => m.isFeatured);
}

export async function getLatestMods(limit = 6): Promise<ModItem[]> {
  const mods = await getAllMods();
  return [...mods]
    .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
    .slice(0, limit);
}

export async function getMostDownloadedMods(limit = 6): Promise<ModItem[]> {
  const mods = await getAllMods();
  return [...mods]
    .sort((a, b) => b.downloadsCount - a.downloadsCount)
    .slice(0, limit);
}

export async function getRelatedMods(currentModId: string, category: string, limit = 4): Promise<ModItem[]> {
  const mods = await getAllMods();
  return mods
    .filter((m) => m.id !== currentModId && (m.category === category || m.game === m.game))
    .slice(0, limit);
}

export async function saveMod(mod: ModItem): Promise<{ success: boolean; mod: ModItem; message: string }> {
  try {
    const mods = await getAllMods();
    const existingIndex = mods.findIndex((m) => m.id === mod.id || m.slug === mod.slug);
    const isNewMod = existingIndex < 0;

    if (existingIndex >= 0) {
      mods[existingIndex] = mod;
    } else {
      mods.unshift(mod);
    }

    inMemoryMods = mods;

    // Try to write to local file system
    let savedLocally = false;
    try {
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(mods, null, 2) + '\n', 'utf-8');
      savedLocally = true;
    } catch {
      // Expected on Vercel read-only serverless runtime
    }

    // Persist directly to GitHub so Vercel auto-deploys live
    let githubCommitted = false;
    if (isGitHubConfigured()) {
      const ghRes = await saveModsToGitHub(
        mods,
        `feat(admin): ${existingIndex >= 0 ? 'update' : 'add'} ${mod.name}`
      );
      githubCommitted = ghRes.success;
      if (!ghRes.success && !savedLocally) {
        return {
          success: false,
          mod,
          message: ghRes.error || 'Failed to sync mod to GitHub.',
        };
      }
    } else if (!savedLocally) {
      return {
        success: false,
        mod,
        message:
          'GITHUB_TOKEN is not configured in Vercel Environment Variables. Add GITHUB_TOKEN to publish mods permanently from your phone.',
      };
    }

    let discordSent = false;
    if (isNewMod) {
      const discordRes = await notifyDiscordNewMod(mod);
      discordSent = discordRes.sent;
      if (!discordRes.sent && discordRes.error) {
        console.warn('Discord notification failed:', discordRes.error);
      }
    }

    const baseMessage = githubCommitted
      ? 'Mod published to GitHub! Live site updates automatically in ~25 seconds.'
      : 'Mod saved successfully!';

    return {
      success: true,
      mod,
      message: discordSent ? `${baseMessage} Also announced on Discord!` : baseMessage,
    };
  } catch (err: any) {
    console.error('Failed to save mod:', err);
    return { success: false, mod, message: err?.message || 'Failed to save mod' };
  }
}

export async function deleteMod(id: string): Promise<{ success: boolean; message: string }> {
  try {
    const mods = await getAllMods();
    const updated = mods.filter((m) => m.id !== id && m.slug !== id);
    inMemoryMods = updated;

    let savedLocally = false;
    try {
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(updated, null, 2) + '\n', 'utf-8');
      savedLocally = true;
    } catch {
      // Expected on Vercel read-only serverless runtime
    }

    let githubCommitted = false;
    if (isGitHubConfigured()) {
      const ghRes = await saveModsToGitHub(updated, `chore(admin): delete mod ${id}`);
      githubCommitted = ghRes.success;
      if (!ghRes.success && !savedLocally) {
        return {
          success: false,
          message: ghRes.error || 'Failed to delete mod from GitHub.',
        };
      }
    } else if (!savedLocally) {
      return {
        success: false,
        message:
          'GITHUB_TOKEN is not configured in Vercel. Add GITHUB_TOKEN to delete mods permanently from your phone.',
      };
    }

    return {
      success: true,
      message: githubCommitted
        ? 'Mod deleted & synced to GitHub! Live site updates in ~25 seconds.'
        : 'Mod deleted successfully',
    };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Failed to delete mod' };
  }
}

export async function incrementDownloadCount(slugOrId: string): Promise<number> {
  const mods = await getAllMods();
  const mod = mods.find((m) => m.id === slugOrId || m.slug === slugOrId);
  if (mod) {
    mod.downloadsCount = (mod.downloadsCount || 0) + 1;
    try {
      fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(mods, null, 2), 'utf-8');
    } catch {
      // In-memory increment suffices on serverless
    }
    return mod.downloadsCount;
  }
  return 0;
}
