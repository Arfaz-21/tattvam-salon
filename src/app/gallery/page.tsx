'use client';

import React, { useState, useMemo } from 'react';
import { Sparkles, Instagram, Heart, MessageCircle } from 'lucide-react';
import TransformationSlider from '@/components/sections/TransformationSlider';

interface GalleryItem {
  id: string;
  category: 'hair' | 'skin' | 'makeup' | 'grooming';
  title: string;
  url: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    category: 'hair',
    title: 'Luxury Balayage & Styled Waves',
    url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: 'g2',
    category: 'makeup',
    title: 'HD Bridal Glow & Hair Setting',
    url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: 'g3',
    category: 'skin',
    title: 'Post-Hydrafacial Cellular Radiance',
    url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: 'g4',
    category: 'grooming',
    title: 'Precision Fade & Sharp Beard Grooming',
    url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: 'g5',
    category: 'hair',
    title: 'Nanoplastia Straightening Finish',
    url: 'https://images.unsplash.com/photo-1605497746444-ac9dbd39f69c?auto=format&fit=crop&q=80&w=400&h=400',
  },
  {
    id: 'g6',
    category: 'makeup',
    title: 'Premium Party HD Makeup Look',
    url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=400&h=400',
  },
];

const instagramPosts = [
  { id: 'ig1', likes: '124', comments: '18', url: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'ig2', likes: '243', comments: '24', url: 'https://images.unsplash.com/photo-1600948836101-f9ffdb5965e5?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'ig3', likes: '189', comments: '12', url: 'https://images.unsplash.com/photo-1522337060-31157833a4b1?auto=format&fit=crop&q=80&w=300&h=300' },
  { id: 'ig4', likes: '312', comments: '35', url: 'https://images.unsplash.com/photo-1519415943487-7ea86d17d6d8?auto=format&fit=crop&q=80&w=300&h=300' },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return galleryItems;
    return galleryItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-luxury-black pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center">
          <span className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">Lookbook</span>
          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-wide mt-2">Transformations & Artistry</h1>
          <div className="w-16 h-[1px] bg-gold mx-auto mt-4" />
        </div>

        {/* Before & After Transformation Slider Section */}
        <section className="space-y-6 pt-4">
          <div className="text-center max-w-xl mx-auto">
            <span className="font-sans text-[9px] tracking-widest text-gold uppercase">Visual Proof</span>
            <h2 className="font-serif text-xl sm:text-2xl text-white mt-1">Before & After Showcases</h2>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Slide the central partition to see details of our restoration treatments.
            </p>
          </div>
          <TransformationSlider />
        </section>

        {/* Filterable Portfolio Gallery Grid */}
        <section className="space-y-8 pt-8">
          <div className="text-center max-w-xl mx-auto">
            <div className="inline-flex items-center space-x-2 text-gold">
              <Sparkles className="w-4 h-4" />
              <span className="font-sans text-[10px] tracking-widest uppercase">Portfolio Lookbook</span>
            </div>
            <h2 className="font-serif text-2xl text-white mt-1">Our Style Board</h2>
          </div>

          {/* Filters */}
          <div className="flex justify-center flex-wrap gap-2 border-b border-luxury-border/40 pb-4">
            {['all', 'hair', 'skin', 'makeup', 'grooming'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2 text-[10px] tracking-widest uppercase border transition-all duration-300 rounded-none ${
                  activeFilter === filter
                    ? 'border-gold bg-gold text-luxury-black font-semibold'
                    : 'border-luxury-border/60 bg-luxury-black/40 text-gray-400 hover:border-gold hover:text-white'
                }`}
              >
                {filter === 'all' ? 'All Looks' : filter}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-square border border-luxury-border/60 overflow-hidden bg-luxury-charcoal"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Gold Highlight Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="font-sans text-[9px] tracking-widest text-gold uppercase mb-1">
                    {item.category}
                  </span>
                  <h4 className="font-serif text-md text-white tracking-wide">
                    {item.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Instagram Feed Grid Placeholder */}
        <section className="space-y-8 pt-8 border-t border-luxury-border/40">
          <div className="text-center max-w-xl mx-auto">
            <Instagram className="w-6 h-6 text-gold mx-auto mb-2" />
            <h2 className="font-serif text-xl sm:text-2xl text-white">Join Our Community</h2>
            <p className="font-sans text-xs text-gray-500 mt-2">
              Follow us on Instagram <a href="https://instagram.com" className="text-gold hover:underline">@tattvamsalonspa</a> for daily updates and trend highlights.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((post) => (
              <a
                key={post.id}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden border border-luxury-border/40 bg-luxury-charcoal"
              >
                <img
                  src={post.url}
                  alt="Instagram post thumbnail"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:brightness-50"
                />
                {/* Social count overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 space-x-6 text-white text-xs font-sans">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-4 h-4 fill-white text-white" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageCircle className="w-4 h-4 fill-white text-white" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
