'use client';

import React from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`shimmer-bg ${className}`} />;
}

export function ServiceSkeleton() {
  return (
    <div className="border border-luxury-border/40 p-6 space-y-4 bg-luxury-charcoal/20">
      <div className="flex justify-between items-start">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-6 w-16" />
      </div>
      <Skeleton className="h-4 w-1/4" />
      <div className="space-y-2 pt-2">
        <Skeleton className="h-3.5 w-full" />
        <Skeleton className="h-3.5 w-5/6" />
      </div>
      <div className="pt-4 flex justify-between items-center">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-8 w-24" />
      </div>
    </div>
  );
}

export function TeamSkeleton() {
  return (
    <div className="border border-luxury-border/40 bg-luxury-charcoal/20">
      <Skeleton className="aspect-[4/5] w-full" />
      <div className="p-6 space-y-3">
        <Skeleton className="h-6 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-10 w-full mt-4" />
      </div>
    </div>
  );
}

export function GallerySkeleton() {
  return (
    <div className="border border-luxury-border/40 bg-luxury-charcoal/20">
      <Skeleton className="aspect-square w-full" />
      <div className="p-4 space-y-2">
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    </div>
  );
}
