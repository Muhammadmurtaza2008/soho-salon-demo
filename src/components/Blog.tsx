import React, { useState } from 'react';
import { Search, Clock, User, Sparkles, BookOpen, X, ArrowUpRight, HelpCircle, AlertCircle } from 'lucide-react';
import { blogArticles } from '../data';
import { BlogArticle } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [readingArticle, setReadingArticle] = useState<BlogArticle | null>(null);

  const categories = ['all', 'Bridal', 'Hair Care', 'Skincare', 'Hair Coloring', 'Body Spa', 'Lifestyle'];

  const filteredArticles = blogArticles.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.metaDescription.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="bg-stone-900 py-24 px-4 sm:px-6 lg:px-8 border-b border-amber-900/10" id="blog-soho">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase">Sovereign Intellect</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-100 tracking-tight">
            Our Elite Beauty & Skincare Blog
          </h2>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Survive Karachi's weather with tips from our award-winning hair colorists, certified aesthetic medicine doctors, and makeup experts.
          </p>
        </div>

        {/* Search & Category Filter Grid */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-stone-850">
          {/* Search Bar */}
          <div className="relative max-w-md w-full shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-500" />
            <input
              type="text"
              placeholder="Search beauty secrets & hair tips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-stone-200 bg-stone-950 border border-stone-800 rounded-sm focus:outline-none focus:border-amber-500 text-xs"
            />
          </div>

          {/* Category Scroller */}
          <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-[10px] uppercase tracking-wider font-semibold border rounded-sm transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-950/40 border-amber-500 text-amber-400 shadow-md shadow-amber-950/20'
                    : 'bg-transparent border-stone-850 text-stone-400 hover:text-stone-200'
                }`}
              >
                {cat === 'all' ? 'All Guides' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredArticles.map((art) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                key={art.id}
                onClick={() => setReadingArticle(art)}
                className="group cursor-pointer rounded-lg border border-stone-850 bg-stone-950/30 overflow-hidden hover:border-amber-500/20 hover:bg-stone-950/60 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Thumbnail Banner */}
                  <div className="h-48 overflow-hidden relative border-b border-stone-950">
                    <img
                      src={art.featuredImage}
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 px-2 py-0.5 rounded-sm bg-stone-950/80 backdrop-blur-xs text-[8px] uppercase tracking-wider text-amber-500 border border-amber-500/20 font-bold">
                      {art.category}
                    </div>
                  </div>

                  {/* Text Intro */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-3 text-[10px] text-stone-500 font-mono">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-amber-500/60" />
                        <span>{art.readingTime}</span>
                      </div>
                      <span>&bull;</span>
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3 text-amber-500/60" />
                        <span>By {art.author.split(' ')[0]}</span>
                      </div>
                    </div>

                    <h3 className="font-serif text-lg text-stone-100 group-hover:text-amber-400 transition-colors font-medium leading-snug">
                      {art.title}
                    </h3>

                    <p className="text-stone-300 text-xs leading-relaxed tracking-wide line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                </div>

                {/* Card Footer CTA */}
                <div className="p-6 pt-0 flex items-center justify-between border-t border-stone-900 mt-2 text-[10px] uppercase tracking-wider font-extrabold text-amber-500 group-hover:text-amber-400 transition-colors">
                  <span>Read Beauty Guide</span>
                  <ArrowUpRight className="w-4 h-4 text-amber-500/60" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredArticles.length === 0 && (
          <div className="text-center py-16 space-y-4 rounded-lg border border-dashed border-stone-800 bg-stone-950/20 max-w-md mx-auto">
            <AlertCircle className="w-10 h-10 text-amber-600/40 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-serif text-stone-300 text-sm font-semibold">No Beauty Secrets Found</h4>
              <p className="text-xs text-stone-500">We haven't penned a guide matching "{searchQuery}" yet. Try searching for hair, skin, or bridal.</p>
            </div>
          </div>
        )}

        {/* Article Full Reader Modal */}
        <AnimatePresence>
          {readingArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/90 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="relative max-w-3xl w-full rounded-lg border border-amber-500/20 bg-stone-900 p-6 sm:p-8 overflow-y-auto max-h-[92vh] shadow-2xl space-y-6"
              >
                {/* Close Button */}
                <button
                  onClick={() => setReadingArticle(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-md bg-stone-950/80 border border-stone-850 text-stone-400 hover:text-amber-500 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Large Featured Image */}
                <div className="h-64 sm:h-80 rounded-md overflow-hidden relative border border-stone-950 shadow-md">
                  <img
                    src={readingArticle.featuredImage}
                    alt={readingArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-6 space-y-1">
                    <span className="text-[9px] uppercase tracking-widest text-amber-500 bg-stone-950/80 px-2.5 py-1 border border-amber-500/20 rounded-sm font-bold">
                      {readingArticle.category}
                    </span>
                    <h4 className="text-stone-400 text-[10px] font-mono flex items-center space-x-1 pt-1">
                      <span>Published by {readingArticle.author}</span>
                      <span>&bull;</span>
                      <span>{readingArticle.publishedDate}</span>
                    </h4>
                  </div>
                </div>

                {/* Article Copy */}
                <div className="space-y-6">
                  <h3 className="font-serif text-2xl sm:text-3xl text-stone-100 font-medium leading-tight">
                    {readingArticle.title}
                  </h3>

                  <div className="space-y-4">
                    {readingArticle.content.map((para, pIdx) => (
                      <p key={pIdx} className="text-stone-300 text-xs sm:text-sm leading-relaxed tracking-wide font-light">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Creative developer box: Image suggestion and SEO keywords */}
                <div className="p-4 rounded-sm border border-stone-800 bg-stone-950/40 space-y-3">
                  <div className="flex items-center space-x-2 text-amber-500">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] uppercase tracking-wider font-bold">SEO & Developer Production Assets</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <span className="text-stone-400 font-semibold text-[10px] uppercase block">Visual Asset Prompt Recommendation:</span>
                      <p className="text-stone-300 italic leading-relaxed text-[11px] bg-stone-900 p-2 rounded-xs border border-stone-850">
                        "{readingArticle.imageSuggestion}"
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-stone-400 font-semibold text-[10px] uppercase block">Bespoke Meta Description tags:</span>
                      <p className="text-stone-300 leading-relaxed text-[11px]">
                        "{readingArticle.metaDescription}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Call To Action Button */}
                <div className="pt-6 border-t border-stone-850 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-left">
                    <span className="text-[9px] uppercase tracking-wider text-stone-500 font-bold block">Exclusive Invitation</span>
                    <span className="text-stone-300 text-xs sm:text-sm font-semibold">{readingArticle.cta}</span>
                  </div>
                  <button
                    onClick={() => {
                      setReadingArticle(null);
                      // This can scroll down or trigger booking wizard!
                    }}
                    className="px-6 py-3 w-full sm:w-auto bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm hover:from-amber-400 hover:to-amber-500 transition-all flex items-center justify-center space-x-1.5 active:scale-95"
                  >
                    <span>Request VIP Booking Now</span>
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
