// @ts-nocheck
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error) => void;
}

interface State {
  hasError: boolean;
  errorMsg?: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, errorMsg: error.message };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Handle WebGL errors gracefully - expected when hardware acceleration unavailable
    if (
      error.message?.includes('WebGL context') ||
      error.message?.includes('Error creating WebGL')
    ) {
      // Show fallback UI without logging noise
      if (this.props.onError) {
        this.props.onError(error);
      }
      return;
    }

    // Log other unexpected errors for debugging
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
    if (this.props.onError) {
      this.props.onError(error);
    }
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return <>{this.props.fallback}</>;
      }
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-agency-black opacity-80 z-0 border border-agency-darkred/20">
           <div className="text-center font-mono text-agency-red/60 text-sm tracking-widest bg-black/50 p-4 border border-agency-darkred backdrop-blur-sm max-w-lg">
             <span className="block mb-2 text-agency-red opacity-80">[ SPLINE_RENDER_FAILURE ]</span>
             <span className="text-xs text-white/40 block mb-2">Hardware acceleration or component initialization failed.</span>
             <div className="text-[10px] text-zinc-500 overflow-hidden wrap-break-word">{this.state.errorMsg}</div>
           </div>
        </div>
      );
    }

    return <>{this.props.children}</>;
  }
}
