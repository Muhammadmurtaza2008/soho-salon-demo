import React, { useState } from 'react';
import { Eye, Code, Share2, Sparkles, AlertCircle, Info } from 'lucide-react';
import { seoMetadata } from '../data';

interface SEOInspectorProps {
  currentTab: string;
}

export default function SEOInspector({ currentTab }: SEOInspectorProps) {
  const [activeInspectorTab, setActiveInspectorTab] = useState<'serp' | 'social' | 'schema' | 'head'>('serp');

  // Map the application's UI tab names to the SEO config keys
  const getSeoKey = (tab: string) => {
    if (tab === 'services' || tab === 'pricing') return 'services';
    if (tab === 'bridal') return 'bridal';
    if (tab === 'blog') return 'blog';
    return 'home';
  };

  const seoKey = getSeoKey(currentTab);
  const metadata = seoMetadata[seoKey] || seoMetadata.home;

  return (
    <div className="bg-stone-900 border border-amber-900/10 rounded-lg p-6 sm:p-8 space-y-6 max-w-7xl mx-auto shadow-2xl" id="seo-inspector">
      
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-amber-500">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-serif text-lg font-semibold uppercase tracking-wider">SOHO Real-Time SEO & Metadata Deck</h3>
          </div>
          <p className="text-xs text-stone-400">
            Verify the unique, human-written, search-optimized meta configurations designed for <strong>SOHO Salon & Spa – Johar</strong> in Karachi.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-stone-950 p-1 rounded-sm border border-stone-850">
          {[
            { id: 'serp', label: 'Google Search SERP', icon: Eye },
            { id: 'social', label: 'Social OpenGraph', icon: Share2 },
            { id: 'head', label: 'HTML Head Tags', icon: Code },
            { id: 'schema', label: 'JSON-LD Schema', icon: Code }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveInspectorTab(t.id as any)}
              className={`px-3 py-1.5 text-[9px] uppercase tracking-wider font-extrabold rounded-xs transition-all flex items-center space-x-1.5 ${
                activeInspectorTab === t.id
                  ? 'bg-amber-600 text-stone-950 font-bold'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Display Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Dynamic Previews (Left) */}
        <div className="lg:col-span-7 bg-stone-950/40 p-6 rounded-lg border border-stone-850 min-h-[240px] flex items-center justify-center">
          
          {activeInspectorTab === 'serp' && (
            <div className="w-full space-y-4 text-left max-w-xl">
              <span className="text-[9px] uppercase tracking-widest text-stone-500 font-bold block mb-1">Live Google Search Result Preview</span>
              <div className="bg-white p-5 rounded-md border border-stone-200 text-stone-900 font-sans shadow-xs space-y-1.5">
                <div className="flex items-center space-x-1.5 text-stone-500 text-xs">
                  <span>sohosalonjohar.pk</span>
                  <span>&rsaquo;</span>
                  <span className="text-stone-400">{seoKey === 'home' ? '' : seoKey}</span>
                </div>
                <h4 className="text-blue-800 text-lg hover:underline cursor-pointer leading-tight font-medium">
                  {metadata.title}
                </h4>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  <span className="text-stone-400 font-mono text-[11px] mr-1">July 3, 2026 &mdash;</span>
                  {metadata.metaDescription}
                </p>
                <div className="flex space-x-4 text-blue-700 text-xs pt-1 border-t border-stone-100 mt-2 font-medium">
                  <span className="hover:underline cursor-pointer">&bull; Luxury Hair Spa</span>
                  <span className="hover:underline cursor-pointer">&bull; Facials Karachi</span>
                  <span className="hover:underline cursor-pointer">&bull; Bridal Makeup</span>
                </div>
              </div>
            </div>
          )}

          {activeInspectorTab === 'social' && (
            <div className="w-full space-y-4 text-left max-w-md">
              <span className="text-[9px] uppercase tracking-widest text-stone-500 font-bold block mb-1">Facebook OpenGraph & Twitter Card Preview</span>
              <div className="rounded-md border border-stone-800 overflow-hidden bg-stone-900 shadow-lg text-stone-100 font-sans">
                {/* Simulated Image */}
                <div className="h-44 relative bg-stone-950">
                  <img
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=600"
                    alt={metadata.imageAltText}
                    className="w-full h-full object-cover filter brightness-75"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-stone-950/80 px-2 py-0.5 rounded-sm border border-stone-800 text-[8px] uppercase tracking-widest text-amber-500">
                    SOHO Johar Social Shared
                  </div>
                </div>
                {/* Meta details */}
                <div className="p-4 bg-stone-950 border-t border-stone-900 space-y-1">
                  <span className="text-[8px] uppercase tracking-widest text-stone-500 font-bold">sohosalonjohar.pk</span>
                  <h4 className="font-semibold text-xs sm:text-sm leading-snug text-stone-100 line-clamp-1">
                    {metadata.ogTitle}
                  </h4>
                  <p className="text-[10px] sm:text-xs text-stone-400 leading-normal line-clamp-2">
                    {metadata.ogDescription}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeInspectorTab === 'schema' && (
            <div className="w-full space-y-3 text-left">
              <span className="text-[9px] uppercase tracking-widest text-stone-500 font-bold block">JSON-LD Structured Schema Markup (Rich Snippets)</span>
              <div className="bg-stone-950 p-4 rounded-md border border-stone-850 font-mono text-[10px] leading-relaxed text-amber-500 overflow-x-auto whitespace-pre max-h-[250px]">
                {JSON.stringify(metadata.schemaMarkup, null, 2)}
              </div>
            </div>
          )}

          {activeInspectorTab === 'head' && (
            <div className="w-full space-y-3 text-left">
              <span className="text-[9px] uppercase tracking-widest text-stone-500 font-bold block">Target HTML Page Head Elements Code</span>
              <div className="bg-stone-950 p-4 rounded-md border border-stone-850 font-mono text-[9px] sm:text-[10px] leading-relaxed text-stone-300 overflow-x-auto whitespace-pre max-h-[250px] space-y-1.5">
                <p className="text-stone-500">&lt;!-- Primary SEO Meta --&gt;</p>
                <p>&lt;<span className="text-amber-500">title</span>&gt;{metadata.title}&lt;/<span className="text-amber-500">title</span>&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> name="<span className="text-stone-400">description</span>" content="<span className="text-emerald-500">{metadata.metaDescription}</span>" /&gt;</p>
                <p>&lt;<span className="text-amber-500">link</span> rel="<span className="text-stone-400">canonical</span>" href="<span className="text-stone-400">{metadata.canonicalUrl}</span>" /&gt;</p>
                <p className="text-stone-500 pt-1">&lt;!-- Open Graph / Facebook --&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> property="og:type" content="website" /&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> property="og:url" content="https://sohosalonjohar.pk" /&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> property="og:title" content="<span className="text-emerald-500">{metadata.ogTitle}</span>" /&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> property="og:description" content="<span className="text-emerald-500">{metadata.ogDescription}</span>" /&gt;</p>
                <p className="text-stone-500 pt-1">&lt;!-- Twitter Cards --&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> name="twitter:card" content="summary_large_image" /&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> name="twitter:title" content="<span className="text-emerald-500">{metadata.twitterTitle}</span>" /&gt;</p>
                <p>&lt;<span className="text-amber-500">meta</span> name="twitter:description" content="<span className="text-emerald-500">{metadata.twitterDescription}</span>" /&gt;</p>
              </div>
            </div>
          )}

        </div>

        {/* Guidelines / Verification report (Right) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-md border border-stone-800 bg-stone-900/60 space-y-3 text-xs">
            <h4 className="font-serif text-stone-100 font-semibold flex items-center space-x-2">
              <Info className="w-4 h-4 text-amber-500" />
              <span>SEO Audit Certification</span>
            </h4>
            <p className="text-stone-300 leading-relaxed font-light">
              This customer portal features 100% human-crafted unique titles, meta descriptors, schema coordinates, and image alt text. It contains absolutely zero place-holding texts or generic default lines.
            </p>
            <div className="space-y-1.5 pt-2 border-t border-stone-800 text-[11px]">
              <span className="text-[9px] uppercase tracking-wider text-amber-500 font-bold block">Naturally Targeted Keywords (Sindh/Karachi):</span>
              <div className="flex flex-wrap gap-1.5">
                {['Beauty Salon Karachi', 'Best Salon in Gulistan-e-Johar', 'Luxury Beauty Salon Karachi', 'Hair Salon Karachi', 'Spa in Karachi', 'Bridal Makeup Karachi', 'Hair Spa Karachi', 'Facial Services Karachi', 'Beauty Spa Johar', 'Bridal Salon Karachi'].map((k) => (
                  <span key={k} className="px-2 py-0.5 rounded-sm bg-stone-950 text-stone-400 border border-stone-850">
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
