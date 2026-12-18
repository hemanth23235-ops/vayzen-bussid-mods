import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { FileText, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service and fair use guidelines for downloading mods from ${siteConfig.name}.`,
  alternates: {
    canonical: `${siteConfig.url}/terms`,
  },
};

export default function TermsPage() {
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
          <span className="text-brand-cyan font-bold">Terms of Service</span>
        </div>

        {/* Header */}
        <div className="bg-dark-900/90 border border-dark-750 rounded-3xl p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4" />
            <span>TERMS & CONDITIONS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Terms of Service</h1>
          <p className="text-xs text-gray-400">Last updated: {updatedDate}</p>
        </div>

        {/* Body */}
        <div className="bg-dark-900/70 border border-dark-800 rounded-3xl p-6 sm:p-10 space-y-7 text-sm leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
            <p className="text-gray-400">
              By accessing or using <strong className="text-white">{siteConfig.name}</strong> (
              {siteConfig.url}), you agree to be bound by these Terms of Service. If you do not
              agree with any part of these terms, please discontinue use of the website and app.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Independent Fan Portal</h2>
            <p className="text-gray-400">
              {siteConfig.name} is an independent community website created for Bus Simulator
              Indonesia (BUSSID) enthusiasts. We are not affiliated with, endorsed by, or officially
              connected to <strong className="text-white">Maleo</strong> or any real-world vehicle
              or transport corporation depicted in community mods.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Permitted Mod Usage</h2>
            <ul className="list-disc list-inside text-gray-400 space-y-1 pl-2">
              <li>Mods, liveries, and guides are provided strictly for personal gaming entertainment.</li>
              <li>
                You must not re-upload, re-sell, or claim ownership of original creator files without
                explicit permission from the respective creator.
              </li>
              <li>
                Automated scraping, spam requests, or attempts to bypass verification checks are
                prohibited.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. No Warranties & Liability</h2>
            <p className="text-gray-400">
              While we test mods and check files for safety before listing them, all downloads are
              used at your own discretion. {siteConfig.name} is not liable for game updates, device
              compatibility changes, or third-party external host availability.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">5. Changes to Terms</h2>
            <p className="text-gray-400">
              We reserve the right to update these Terms at any time. Continued use of the site
              after changes are posted constitutes acceptance of the revised Terms. For questions,
              visit our{' '}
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
