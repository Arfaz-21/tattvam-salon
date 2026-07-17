'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function GlobalError({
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
    <html lang="en">
      <body className="bg-luxury-black text-white antialiased min-h-screen flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full border border-luxury-border/60 bg-luxury-charcoal/30 p-8 text-center space-y-6 relative">
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-gold/5 rounded-full blur-2xl" />
          
          <div className="mx-auto w-12 h-12 bg-red-950/20 border border-red-500/20 rounded-full flex items-center justify-center text-red-400 mb-2 animate-pulse">
            <AlertTriangle className="w-5 h-5" />
          </div>

          <div className="space-y-2">
            <span className="font-sans text-[9px] tracking-[0.4em] text-gold uppercase block">System Notification</span>
            <h2 className="font-serif text-2xl text-white">An unexpected error occurred</h2>
            <p className="font-sans text-xs text-gray-500 leading-relaxed">
              We apologize for the inconvenience. Our systems have logged this issue, and we invite you to refresh the session.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => reset()}
              className="w-full bg-gold hover:bg-gold-hover text-luxury-black font-sans text-xs tracking-widest uppercase font-semibold py-3.5 flex items-center justify-center space-x-2 rounded-none transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retry Session</span>
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
