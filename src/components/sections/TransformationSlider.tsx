'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface SliderData {
  id: string;
  title: string;
  treatment: string;
  beforeImg: string;
  afterImg: string;
}

const transformations: SliderData[] = [
  {
    id: 't-1',
    title: 'Nanoplastia Straightening',
    treatment: 'Organic Hair Realignment',
    beforeImg: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600&h=450',
    afterImg: 'https://images.unsplash.com/photo-1605497746444-ac9dbd39f69c?auto=format&fit=crop&q=80&w=600&h=450',
  },
  {
    id: 't-2',
    title: 'Hair Botox Restoration',
    treatment: 'Damaged Fiber Reconstruction',
    beforeImg: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600&h=450',
    afterImg: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?auto=format&fit=crop&q=80&w=600&h=450',
  },
];

export default function TransformationSlider() {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [activeTransform, setActiveTransform] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };


  useEffect(() => {
    const handleGlobalMouseUp = () => {
      isDragging.current = false;
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);

    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  const handleStartDrag = () => {
    isDragging.current = true;
  };

  const active = transformations[activeTransform];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Transformation Selector Tabs */}
      <div className="flex justify-center space-x-4 border-b border-luxury-border/40 pb-4">
        {transformations.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => {
              setActiveTransform(idx);
              setSliderPosition(50);
            }}
            className={`font-serif text-sm tracking-wider pb-2 relative transition-colors duration-300 ${
              activeTransform === idx ? 'text-gold' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {t.title}
            {activeTransform === idx && (
              <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold" />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        {/* Text Description */}
        <div className="md:col-span-4 space-y-4">
          <div className="inline-flex items-center space-x-2 text-gold">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="font-sans text-[10px] tracking-widest uppercase">Client Transformation</span>
          </div>
          <h3 className="font-serif text-2xl text-white tracking-wide">{active.title}</h3>
          <p className="font-sans text-xs text-gold uppercase tracking-widest font-semibold">{active.treatment}</p>
          <p className="font-sans text-xs text-gray-400 leading-relaxed">
            Drag the central slider left or right to view the dramatic structural repair. Our bespoke treatments seal hair cuticles, eliminate frizz, and restore premium glass-like shine.
          </p>
          <div className="pt-2 flex space-x-6 text-[11px] font-sans tracking-widest text-gray-500 uppercase">
            <div>
              <span className="text-white block font-serif text-sm mb-0.5">Before</span>
              Dull, dry & frizzy hair
            </div>
            <div>
              <span className="text-gold block font-serif text-sm mb-0.5">After</span>
              Sleek, healthy & aligned
            </div>
          </div>
        </div>

        {/* Drag Reveal Slider */}
        <div className="md:col-span-8">
          <div
            ref={containerRef}
            onMouseDown={handleStartDrag}
            onMouseMove={(e) => handleMouseMove(e.nativeEvent)}
            onTouchStart={handleStartDrag}
            onTouchMove={(e) => handleTouchMove(e.nativeEvent)}
            className="relative aspect-[4/3] w-full border border-luxury-border/60 select-none overflow-hidden cursor-ew-resize bg-luxury-charcoal"
          >
            {/* After Image (Background) */}
            <img
              src={active.afterImg}
              alt="After treatment look"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute bottom-4 right-4 bg-luxury-black/80 px-3 py-1 text-[10px] font-sans tracking-widest text-gold uppercase border border-gold/20">
              After Treatment
            </div>

            {/* Before Image (Foreground, clipped) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img
                src={active.beforeImg}
                alt="Before treatment look"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-luxury-black/80 px-3 py-1 text-[10px] font-sans tracking-widest text-white uppercase border border-luxury-border/40">
                Before
              </div>
            </div>

            {/* Slider Handle Divider */}
            <div
              className="absolute top-0 bottom-0 w-[1px] bg-gold pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Slider Grab Handle Button */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full border border-gold bg-luxury-black/90 flex items-center justify-center shadow-2xl">
                <div className="flex space-x-1 items-center justify-center text-gold">
                  <span className="text-[10px]">◄</span>
                  <span className="text-[10px]">►</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
