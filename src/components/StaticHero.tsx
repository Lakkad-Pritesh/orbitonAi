import React from 'react';

/**
 * High-performance fallback component that mimics the Spline scene
 * using CSS gradients and grid patterns.
 */
export function StaticHero() {
  return (
    <div className="absolute inset-0 z-0 bg-agency-black overflow-hidden select-none">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
      
      {/* Hero Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 bg-agency-darkred/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-100 h-100 bg-agency-crimson/10 blur-[100px] rounded-full pointer-events-none" />
      
      {/* Floating Elements (Pure CSS) */}
      <div className="absolute top-[20%] right-[15%] w-64 h-64 border border-agency-red/20 rotate-45 animate-pulse bg-black/40 backdrop-blur-sm shadow-2xl shadow-agency-red/5">
        <div className="absolute inset-0 border-[0.5px] border-white/5 opacity-50" />
      </div>
      
      <div className="absolute bottom-[30%] left-[10%] w-32 h-32 border border-agency-red/10 -rotate-12 animate-bounce bg-agency-darkred/10" style={{ animationDuration: '8s' }} />
      
      {/* Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-agency-black via-transparent to-agency-black/50 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-agency-black/90 md:from-agency-black/70 to-transparent z-10 pointer-events-none" />
    </div>
  );
}
