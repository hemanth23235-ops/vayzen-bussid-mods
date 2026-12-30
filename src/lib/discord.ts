import { ModItem } from '@/types';
import { siteConfig } from '@/config/site';

function getDiscordWebhookUrl(): string {
  return process.env.DISCORD_WEBHOOK_URL?.trim() || '';
}

export function isDiscordConfigured(): boolean {
  return Boolean(getDiscordWebhookUrl());
}

/**
 * Posts a rich embed announcement to Discord when a new mod is published via /admin.
 * Fails softly so mod publishing never fails if Discord is unreachable.
 */
export async function notifyDiscordNewMod(
  mod: ModItem
): Promise<{ sent: boolean; error?: string }> {
  const webhookUrl = getDiscordWebhookUrl();
  if (!webhookUrl) {
    return { sent: false };
  }

  try {
    const modPageUrl = `${siteConfig.url}/mods/${mod.slug}`;
    const imageUrl = mod.thumbnailUrl?.startsWith('/')
      ? `${siteConfig.url}${mod.thumbnailUrl}`
      : mod.thumbnailUrl;

    const payload = {
      username: siteConfig.channelName,
      avatar_url: `${siteConfig.url}/icons/icon-192.png`,
      content: `🚌 **New ${mod.game} Mod Published!**`,
      embeds: [
        {
          title: mod.name,
          url: modPageUrl,
          description:
            mod.shortDescription ||
            `Download ${mod.name} now on ${siteConfig.name}!`,
          color: 0xff2a3c,
          fields: [
            { name: 'Game', value: mod.game || 'BUSSID', inline: true },
            { name: 'Category', value: mod.category || 'Mods', inline: true },
            { name: 'File Size', value: mod.fileSize || 'N/A', inline: true },
            { name: 'Download Page', value: `[Open Mod Page](${modPageUrl})`, inline: false },
          ],
          ...(imageUrl ? { image: { url: imageUrl } } : {}),
          footer: {
            text: 'VayZenXPlays Mods • Safe Direct Links',
          },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      return { sent: false, error: `Discord webhook returned HTTP ${res.status}: ${text}` };
    }

    return { sent: true };
  } catch (err: any) {
    return { sent: false, error: err?.message || 'Failed to send Discord notification' };
  }
}
