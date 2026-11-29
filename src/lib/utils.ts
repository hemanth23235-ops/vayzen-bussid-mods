import { ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
}

export function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

export function normalizeCategory(cat?: string | null): string {
  if (!cat) return 'all';
  const clean = cat.toLowerCase().trim();
  if (clean === 'all' || clean === 'all-mods' || clean === 'all bussid mods') return 'all';
  if (clean.includes('liver')) return 'liveries';
  if (clean.includes('car')) return 'cars';
  if (clean.includes('truck')) return 'trucks';
  if (clean.includes('map')) return 'maps';
  if (clean.includes('bus')) return 'buses';
  return clean;
}
