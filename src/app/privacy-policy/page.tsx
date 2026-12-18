import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.name} — learn how we handle cookies, analytics, third-party advertising (Google AdSense), and user safety.`,
  alternates: {
    canonical: `${siteConfig.url}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  const updatedDate = 'December 18, 2026';

  return (
    <div className="relative overflow-x-hidden pt-28 pb-20 bg-dark-950 min-h-screen text-gray-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-brand-cyan font-bold">Privacy Policy</span>
        </div>

        {/* Header */}
        <div className="bg-dark-900/90 border border-dark-750 rounded-3xl p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>PRIVACY & DATA SAFETY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Privacy Policy</h1>
          <p className="text-xs text-gray-400">
            Last updated: <span className="text-gray-200 font-semibold">{updatedDate}</span> • Website:{' '}
            <span className="text-brand-cyan">{siteConfig.url}</span>
          </p>
        </div>

        {/* Sections */}
        <div className="bg-dark-900/70 border border-dark-800 rounded-3xl p-6 sm:p-10 space-y-7 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Overview</h2>
            <p className="text-gray-400">
              At <strong className="text-white">{siteConfig.name}</strong> (accessible at{' '}
              {siteConfig.url}), protecting visitor privacy is one of our highest priorities. This
              Privacy Policy explains what information is collected, how third-party advertising
              and security partners use cookies, and how you can manage your preferences.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Information We Collect</h2>
            <p className="text-gray-400">
              You can browse and download Bus Simulator Indonesia (BUSSID) mods without creating an
              account. We only collect information you voluntarily submit, such as:
            </p>
            <ul className="list-disc list-inside text-gray-400 space-y-1 pl-2">
              <li>Mod request submissions (vehicle name, category, optional social handle/notes).</li>
              <li>Emails sent directly to our support address ({siteConfig.contactEmail}).</li>
              <li>Anonymous aggregate traffic and download counters via Vercel Analytics.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Google AdSense & Advertising Cookies</h2>
            <p className="text-gray-400">
              We use or may use <strong className="text-white">Google AdSense</strong> and trusted
              third-party advertising partners to display ads that keep our mod portal free. Google,
              as a third-party vendor, uses cookies (including the DoubleClick DART cookie) to serve
              relevant ads based on a user&apos;s prior visits to this website or other websites on
              the internet.
            </p>
            <p className="text-gray-400">
              Users may opt out of personalized advertising by visiting{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline"
              >
                Google Ads Settings
              </a>{' '}
              or{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-cyan hover:underline"
              >
                aboutads.info
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Cloudflare Turnstile & Security Logs</h2>
            <p className="text-gray-400">
              Download pages and community forms are protected by Cloudflare Turnstile to prevent
              automated spam and abuse. Standard server logs (such as browser type, timestamp, and
              referring URL) may be temporarily processed by our hosting infrastructure for security
              and uptime monitoring.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">5. External Links</h2>
            <p className="text-gray-400">
              Mod download links and video showcases may redirect to external platforms such as
              YouTube, MediaFire, Google Drive, or Sub4Unlock. We do not control the privacy
              practices or content of external websites and encourage you to review their policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">6. Children&apos;s Information</h2>
            <p className="text-gray-400">
              We do not knowingly collect personally identifiable information from children under
              the age of 13. If you believe your child provided personal information on this site,
              please contact us immediately so we can remove it.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">7. Contact Us</h2>
            <p className="text-gray-400">
              If you have questions about this Privacy Policy, email us at{' '}
              <a href={`mailto:${siteConfig.contactEmail}`} className="text-brand-cyan hover:underline">
                {siteConfig.contactEmail}
              </a>{' '}
              or visit our{' '}
              <Link href="/contact" className="text-brand-cyan hover:underline">
                Contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
