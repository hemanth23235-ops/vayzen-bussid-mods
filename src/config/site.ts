import { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'VayZenXPlays Mods',
  title: 'VayZenXPlays Mods - Bus Simulator Indonesia Mods, Liveries & Maps',
  description:
    'Download high-speed Kerala tourist buses, KSRTC, sleeper coaches, Mahindra Thar 4x4, Indian heavy trucks, offroad hill maps, and 4K liveries for Bus Simulator Indonesia. 100% safe direct links.',
  url: 'https://vayzen-bussid-mods.vercel.app',
  channelName: 'VayZenXPlays',
  channelId: 'UC5qvdLGfoB6SetK_Fsq-SGA',
  // Easily update your YouTube channel link here:
  channelUrl: 'https://www.youtube.com/@VayZenXPlayz',
  subscribeUrl: 'https://www.youtube.com/@VayZenXPlayz?sub_confirmation=1',
  subscribersCountText: '358',
  subscribersCount: 358,
  subscriberGoal: 500,
  videosCountText: '249 Videos',
  videosCount: 249,
  discordUrl: 'https://discord.gg/3M2TCvVZp',
  instagramUrl: 'https://instagram.com/vayzenxplayz',
  twitterUrl: 'https://twitter.com/vayzenxplayz',
  telegramUrl: 'https://t.me/vayzenxplayzmods',
  contactEmail: 'contact.vayzenxplayz@gmail.com',
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '0x4AAAAAAGXKxG5yZk13BEEd',
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-4061387729046135',
};

export const navItems = [
  { name: 'Home', href: '/' },
  { name: 'All Mods', href: '/mods' },
  { name: 'Categories', href: '/categories' },
  { name: 'Buses', href: '/mods?category=bussid-buses' },
  { name: 'Livery', href: '/mods?category=bussid-liveries' },
  { name: 'Cars', href: '/mods?category=bussid-cars' },
  { name: 'Trucks', href: '/mods?category=bussid-trucks' },
  { name: 'Maps', href: '/mods?category=bussid-maps' },
  { name: 'YouTube', href: '/#youtube-section' },
  { name: 'Request Mod', href: '/#mod-request-section' },
  { name: 'About', href: '/about' },
];
