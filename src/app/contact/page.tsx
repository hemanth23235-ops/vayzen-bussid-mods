import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Send, MessageSquare, ChevronRight, Bus } from 'lucide-react';
import YouTubeIcon from '@/components/common/YouTubeIcon';
import DiscordIcon from '@/components/common/DiscordIcon';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact ${siteConfig.channelName} for broken download links, mod collaboration, business inquiries, or support.`,
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  const channels = [
    {
      title: 'Direct Support Email',
      subtitle: siteConfig.contactEmail,
      description: 'Best for broken download links, sponsorship inquiries, creator credits, and DMCA requests.',
      href: `mailto:${siteConfig.contactEmail}`,
      cta: 'Send Email',
      icon: Mail,
      external: false,
    },
    {
      title: 'YouTube Channel',
      subtitle: `@${siteConfig.channelName}`,
      description: 'Watch new mod reviews, installation tutorials, and vertical live gameplay streams.',
      href: siteConfig.channelUrl,
      cta: 'Visit YouTube',
      icon: YouTubeIcon,
      external: true,
    },
    {
      title: 'Discord Community',
      subtitle: 'VayZenXPlays Server',
      description: 'Join convoy drives, share BUSSID screenshots, and chat directly with other players.',
      href: siteConfig.discordUrl,
      cta: 'Join Discord',
      icon: DiscordIcon,
      external: true,
    },
    {
      title: 'Telegram Updates',
      subtitle: 'Official Mod Alerts',
      description: 'Get instant alerts whenever a new Kerala bus, car, livery, or map mod drops.',
      href: siteConfig.telegramUrl,
      cta: 'Open Telegram',
      icon: Send,
      external: true,
    },
  ];

  return (
    <div className="relative overflow-x-hidden pt-28 pb-20 bg-dark-950 min-h-screen text-gray-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-brand-cyan font-bold">Contact Us</span>
        </div>

        {/* Header */}
        <div className="bg-dark-900/90 border border-dark-750 rounded-3xl p-6 sm:p-10 text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>GET IN TOUCH</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">
            Contact {siteConfig.channelName}
          </h1>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            Found a broken link, want to request a custom bus or car mod, or have a sponsorship /
            creator inquiry? Reach out anytime below.
          </p>
        </div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {channels.map((ch) => {
            const Icon = ch.icon;
            return (
              <div
                key={ch.title}
                className="p-6 rounded-3xl bg-dark-900/80 border border-dark-750 hover:border-brand-cyan/40 transition flex flex-col justify-between space-y-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-dark-850 border border-dark-700 flex items-center justify-center text-brand-cyan">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-white">{ch.title}</h2>
                      <p className="text-xs text-brand-cyan font-mono">{ch.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed pt-1">{ch.description}</p>
                </div>

                <a
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="w-full py-2.5 px-4 rounded-xl bg-dark-850 hover:bg-brand-cyan text-gray-200 hover:text-dark-950 font-bold text-xs text-center border border-dark-700 hover:border-brand-cyan transition"
                >
                  {ch.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Mod Request Shortcut */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-brand-cyan/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Bus className="w-8 h-8 text-brand-cyan shrink-0" />
            <div>
              <h3 className="text-base font-bold text-white">Want to Request a New BUSSID Mod?</h3>
              <p className="text-xs text-gray-400">
                Use our live community Mod Request form on the homepage.
              </p>
            </div>
          </div>
          <Link
            href="/#mod-request-section"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-cyan to-blue-600 text-dark-950 font-black text-xs shrink-0"
          >
            Request a Mod &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
