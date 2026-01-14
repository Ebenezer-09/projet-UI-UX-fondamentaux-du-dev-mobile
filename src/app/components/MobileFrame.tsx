import React from 'react';
import { Capacitor } from '@capacitor/core';

interface MobileFrameProps {
  children: React.ReactNode;
  /** Force showing/hiding the device frame; undefined = auto (hide on native) */
  showFrame?: boolean;
}

export function MobileFrame({ children, showFrame }: MobileFrameProps) {
  // Detect if running as a native app (Capacitor) — hide the decorative frame on real devices
  const isNative = typeof Capacitor !== 'undefined' && (Capacitor.getPlatform?.() !== 'web');

  // Allow overriding with prop
  if (isNative || showFrame === false) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[375px] h-[812px] bg-white rounded-[40px] shadow-2xl overflow-hidden border-8 border-slate-800">
        {/* Screen content */}
        <div className="h-full overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
