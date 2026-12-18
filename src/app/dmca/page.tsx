import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { Scale, ChevronRight, Mail } from 'lucide-react';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'DMCA & Copyright Policy',
  description: `Copyright and DMCA removal procedure for mods and media listed on ${siteConfig.name}.`,
  alternates: {
    canonical: `${siteConfig.url}/dmca`,
  },
};

export default function DmcaPage() {
  return (
    <div className="relative overflow-x-hidden pt-28 pb-20 bg-dark-950 min-h-screen text-gray-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-brand-cyan font-bold">DMCA Policy</span>
        </div>

        {/* Header */}
        <div className="bg-dark-900/90 border border-dark-750 rounded-3xl p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-xs font-bold uppercase tracking-wider">
            <Scale className="w-4 h-4" />
            <span>COPYRIGHT COMPLIANCE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">DMCA & Removal Policy</h1>
          <p className="text-xs text-gray-400">
            Respecting original 3D modders, livery designers, and content creators.
          </p>
        </div>

        {/* Body */}
        <div className="bg-dark-900/70 border border-dark-800 rounded-3xl p-6 sm:p-10 space-y-6 text-sm leading-relaxed">
          <p className="text-gray-400">
            <strong className="text-white">{siteConfig.name}</strong> respects the intellectual
            property rights of mod developers, livery artists, and content owners. Most mods
            showcased on this portal link to original creator mirrors or authorized community
            releases.
          </p>

          <div className="space-y-2">
            <h2 className="text-lg font-bold text-white">How to Submit a Credit or Takedown Request</h2>
            <p className="text-gray-400">
              If you are an original mod creator or copyright holder and wish to update creator
              credits, replace a download mirror with your official link, or request immediate removal
              of a listing, please send an email with:
            </p>
            <ul className="list-disc list-inside text-gray-400 space-y-1.5 pl-2">
              <li>Your name / creator handle and proof of ownership (YouTube channel or source link).</li>
              <li>The exact URL of the mod page on {siteConfig.url}.</li>
              <li>Whether you prefer updated credit/official mirror link or complete removal.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-dark-950 border border-brand-cyan/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-white font-bold text-sm">Fast 24–48 Hour Resolution</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Send DMCA or credit requests directly to {siteConfig.contactEmail}
              </p>
            </div>
            <a
              href={`mailto:${siteConfig.contactEmail}?subject=DMCA%20or%20Credit%20Request`}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-cyan to-blue-600 text-dark-950 font-black text-xs inline-flex items-center gap-2 shrink-0"
            >
              <Mail className="w-4 h-4" />
              <span>Email DMCA Team</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
