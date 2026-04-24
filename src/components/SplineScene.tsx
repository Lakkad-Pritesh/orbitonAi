import React, { Suspense, lazy } from 'react';
import { ErrorBoundary } from './ErrorBoundary';

const Spline = lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
  fallback?: React.ReactNode;
}

/**
 * Spline 3D Scene Component
 * Renders Spline 3D models with proper error handling and fallback
 */
export function SplineScene({ scene, className, fallback }: SplineSceneProps) {
  return (
    <div className={`w-full h-full ${className || ''}`}>
      <ErrorBoundary fallback={fallback}>
        <Suspense 
          fallback={
            <div className="absolute inset-0 flex items-center justify-center bg-black z-20">
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-0.5 bg-agency-red animate-pulse" />
                <span className="text-agency-red font-mono text-[10px] tracking-[0.3em] uppercase animate-pulse">
                  Initializing 3D Core
                </span>
              </div>
            </div>
          }
        >
          <Spline 
            scene={scene}
            style={{
              width: '100%',
              height: '100%',
              display: 'block'
            }}
          />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}