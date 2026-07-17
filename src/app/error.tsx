'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-luxury-black flex items-center justify-center p-6 pt-28">
      <div className="max-w-md w-full border border-luxury-border/60 bg-luxury-charcoal/30 p-8 text-center space-y-6 relative rounded-none">
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-gold/5 rounded-full blur-2xl" />
        
        <div className="mx-auto w-12 h-12 bg-red-950/20 border border-red-500/20 rounded-full flex items-center justify-center text-red-400 mb-2">
          <AlertCircle className="w-5 h-5" />
        </div>

        <div className="space-y-2">
          <span className="font-sans text-[9px] tracking-[0.4em] text-gold uppercase block">Page Alert</span>
          <h2 className="font-serif text-xl text-white">Ritual failed to load</h2>
          <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
            We encountered a problem loading this specific page. Please retry, or head back to the main portal.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="flex-1 bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 flex items-center justify-center space-x-1.5 rounded-none transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reload Page</span>
          </button>
          <Link
            href="/"
            className="flex-1 border border-luxury-border/60 text-gray-400 hover:text-white px-5 py-3.5 text-xs font-sans tracking-widest uppercase rounded-none transition-colors flex items-center justify-center"
          >
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
