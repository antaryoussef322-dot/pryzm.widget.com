import React, { useState } from 'react';
import { Download, Share, PlusSquare, X, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Suppress button when already launched in standalone PWA mode
  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 shadow-[0_0_16px_rgba(52,211,153,0.35)] ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-xs'
        }`}
      >
        <Download size={14} />
        <span>Install PWA</span>
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowIOSGuide(true)}
        className={`rounded-lg bg-white/10 hover:bg-white/15 border border-cyan-400/40 text-cyan-200 font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs'
        }`}
      >
        <Smartphone size={14} className="text-cyan-300" />
        <span>{isIOS ? 'Add to iPhone' : 'Install on iOS'}</span>
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md p-4 pb-safe"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-pwa-title"
        >
          <div className="w-full max-w-sm rounded-3xl nh-glass p-5 space-y-4 border border-cyan-400/35">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-cyan-300">
                  Full-Screen iPhone 13 PWA
                </p>
                <h3
                  id="ios-pwa-title"
                  className="font-display text-lg font-bold text-white mt-0.5"
                >
                  Install Neon Horizon OS
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close installation guide"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-200 leading-relaxed">
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
                <Share size={18} className="text-cyan-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">1. Tap Share in Safari</p>
                  <p className="text-slate-400 mt-0.5">
                    Open the bottom Safari toolbar and tap the Share icon.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
                <PlusSquare size={18} className="text-emerald-300 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">2. Add to Home Screen</p>
                  <p className="text-slate-400 mt-0.5">
                    Scroll down and select Add to Home Screen. It launches full-screen
                    with the glowing Neon Horizon OS icon and translucent status bar.
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="w-full py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};
