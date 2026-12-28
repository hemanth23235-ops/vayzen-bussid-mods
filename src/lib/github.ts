import { ModItem } from '@/types';

const DEFAULT_REPO = 'hemanth23235-ops/vayzen-bussid-mods';
const DEFAULT_BRANCH = 'main';

export function getGitHubConfig() {
  return {
    token: process.env.GITHUB_TOKEN?.trim() || '',
    repo: process.env.GITHUB_REPO?.trim() || DEFAULT_REPO,
    branch: process.env.GITHUB_BRANCH?.trim() || DEFAULT_BRANCH,
  };
}

export function isGitHubConfigured(): boolean {
  return Boolean(getGitHubConfig().token);
}

interface GitHubCommitOptions {
  filePath: string;
  base64Content: string;
  commitMessage: string;
}

/**
 * Creates or updates a file in the configured GitHub repository via Contents API.
 */
export async function commitFileToGitHub({
  filePath,
  base64Content,
  commitMessage,
}: GitHubCommitOptions): Promise<{ success: boolean; error?: string }> {
  const { token, repo, branch } = getGitHubConfig();
  if (!token) {
    return { success: false, error: 'GITHUB_TOKEN is not configured.' };
  }

  const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath}`;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  };

  try {
    let existingSha: string | undefined;
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
      headers,
      cache: 'no-store',
      signal: AbortSignal.timeout(6000),
    });

    if (getRes.ok) {
      const existingData = await getRes.json();
      existingSha = existingData.sha;
    }

    const putRes = await fetch(apiUrl, {
      method: 'PUT',
      headers,
      body: JSON.stringify({
        message: commitMessage,
        content: base64Content,
        branch,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!putRes.ok) {
      const errBody = await putRes.text();
      return { success: false, error: `GitHub API error (${putRes.status}): ${errBody}` };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || 'GitHub network error' };
  }
}

export async function saveModsToGitHub(
  mods: ModItem[],
  commitMessage: string
): Promise<{ success: boolean; error?: string }> {
  const jsonString = JSON.stringify(mods, null, 2) + '\n';
  const base64Content = Buffer.from(jsonString, 'utf-8').toString('base64');
  return commitFileToGitHub({
    filePath: 'src/data/mods.json',
    base64Content,
    commitMessage,
  });
}
