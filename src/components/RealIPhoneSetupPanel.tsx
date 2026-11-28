import React, { useState } from 'react';
import { Download, Check, Smartphone, Image as ImageIcon, Layers } from 'lucide-react';
import { ALL_APPS, NeonAppDef } from '../data/apps';
import { NeonAppIcon } from './NeonAppIcon';
import {
  WALLPAPER_ASSET_URL,
  renderAppIconDataUrl,
  renderWallpaperDataUrl,
  triggerDataUrlDownload,
} from '../utils/canvasExporter';

export const RealIPhoneSetupPanel: React.FC = () => {
  const [downloadingWallpaper, setDownloadingWallpaper] = useState(false);
  const [downloadingAll, setDownloadingAll] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  const handleDownloadWallpaper = async () => {
    setDownloadingWallpaper(true);
    try {
      const dataUrl = await renderWallpaperDataUrl(1170, 2532);
      triggerDataUrlDownload(dataUrl, 'neon-horizon-os-iphone13-1170x2532.png');
      setLastSaved('wallpaper');
      setTimeout(() => setLastSaved(null), 2200);
    } finally {
      setDownloadingWallpaper(false);
    }
  };

  const handleDownloadIcon = async (app: NeonAppDef) => {
    const dataUrl = await renderAppIconDataUrl(app, 512);
    triggerDataUrlDownload(dataUrl, `neon-horizon-${app.id}-512x512.png`);
    setLastSaved(app.id);
    setTimeout(() => setLastSaved(null), 1600);
  };

  const handleDownloadAllIcons = async () => {
    setDownloadingAll(true);
    try {
      for (const app of ALL_APPS) {
        const dataUrl = await renderAppIconDataUrl(app, 512);
        triggerDataUrlDownload(dataUrl, `neon-horizon-${app.id}-512x512.png`);
        await new Promise((r) => setTimeout(r, 120));
      }
      setLastSaved('all');
      setTimeout(() => setLastSaved(null), 2400);
    } finally {
      setDownloadingAll(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <h2 className="font-display text-lg font-bold text-white">
            Real iPhone 13 Wallpaper & Icon Exporter
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Render 1170×2532 OLED PNG wallpaper and 512×512 squircle PNG icons for Apple Shortcuts
          </p>
        </div>

        <button
          type="button"
          disabled={downloadingAll}
          onClick={handleDownloadAllIcons}
          className="px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 text-slate-950 font-semibold text-xs flex items-center gap-2 transition-colors whitespace-nowrap"
        >
          {lastSaved === 'all' ? <Check size={14} /> : <Download size={14} />}
          <span>{downloadingAll ? 'Exporting 16 PNGs...' : 'Export All 16 Icons (512px)'}</span>
        </button>
      </div>

      {/* Wallpaper Export Card */}
      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-5 items-center p-4 rounded-2xl bg-white/[0.03] border border-white/10">
        <div className="relative aspect-[9/16] w-[150px] mx-auto md:mx-0 rounded-2xl overflow-hidden border border-white/15 bg-[#04050b]">
          <img
            src={WALLPAPER_ASSET_URL}
            alt="iPhone 13 Neon Horizon Wallpaper preview"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-cyan-300 font-medium">
            <ImageIcon size={14} />
            <span>Super Retina XDR Master · 1170 × 2532 px</span>
          </div>
          <h3 className="font-display text-base font-bold text-white">
            Neon Horizon Fluid Wave Wallpaper
          </h3>
          <p className="text-xs text-slate-300/80 leading-relaxed">
            Deep obsidian base layered with electric cobalt, violet, fuchsia, and warm sunset amber
            wave ribbons calibrated for OLED contrast and iPhone 13 glassmorphic icons.
          </p>
          <button
            type="button"
            disabled={downloadingWallpaper}
            onClick={handleDownloadWallpaper}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors"
          >
            {lastSaved === 'wallpaper' ? (
              <Check size={14} className="text-emerald-400" />
            ) : (
              <Download size={14} className="text-cyan-300" />
            )}
            <span>
              {lastSaved === 'wallpaper'
                ? 'Wallpaper PNG Saved'
                : 'Download 1170×2532 Wallpaper PNG'}
            </span>
          </button>
        </div>
      </div>

      {/* Individual Icon Exporter Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white flex items-center gap-2">
            <Layers size={14} className="text-cyan-300" />
            <span>Individual App Icons (Click to Download 512×512 PNG)</span>
          </h3>
          <span className="text-xs text-slate-400">12 Grid + 4 Dock</span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10">
          {ALL_APPS.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => handleDownloadIcon(app)}
              className="group flex flex-col items-center gap-1.5 p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              <NeonAppIcon app={app} size={46} showLabel={false} />
              <span className="text-[10.5px] font-medium text-slate-300 group-hover:text-white truncate max-w-[66px]">
                {lastSaved === app.id ? 'Saved' : app.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Apple Shortcuts Instructions */}
      <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Smartphone size={14} className="text-teal-300" />
          <span>Install on Your Real iPhone 13 via Apple Shortcuts</span>
        </div>
        <ol className="text-xs text-slate-300/85 space-y-1.5 list-decimal list-inside leading-relaxed">
          <li>Save the 1170×2532 wallpaper PNG and set it as your iPhone Home Screen wallpaper.</li>
          <li>Open the Apple Shortcuts app, tap +, select Scripting → Open App, and pick the target app.</li>
          <li>Tap Share → Add to Home Screen, tap the icon thumbnail, and pick the exported 512×512 PNG.</li>
          <li>Add the NeonHorizonWidgets extension from the Xcode project for the Triple Info & Now Playing glass cards.</li>
        </ol>
      </div>
    </div>
  );
};
