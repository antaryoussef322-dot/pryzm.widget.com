import React from 'react';
import { CloudMoon, Pause, Play, Eye, EyeOff, Thermometer } from 'lucide-react';
import { WALLPAPER_ASSET_URL, ALBUM_ART_ASSET_URL } from '../utils/canvasExporter';
import { GRID_APPS } from '../data/apps';
import { NeonAppIcon } from './NeonAppIcon';

interface WidgetKitStudioProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  tempUnit: 'C' | 'F';
  onToggleTempUnit: () => void;
  maskBalance: boolean;
  onToggleMaskBalance: () => void;
  auraIntensity: number;
}

export const WidgetKitStudio: React.FC<WidgetKitStudioProps> = ({
  isPlaying,
  onTogglePlay,
  tempUnit,
  onToggleTempUnit,
  maskBalance,
  onToggleMaskBalance,
  auraIntensity,
}) => {
  const temp = tempUnit === 'C' ? '22°C' : '72°F';
  const balance = maskBalance ? '$••••' : '$4,898';

  return (
    <div className="space-y-6">
      {/* Interactive WidgetKit Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <h2 className="font-display text-lg font-bold text-white">
            iOS WidgetKit Extension Previews
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Medium (329×155 pt) and Large (329×345 pt) Home Screen widgets for iPhone 13
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTempUnit}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            <Thermometer size={13} className="text-cyan-300" />
            <span>Unit: °{tempUnit}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMaskBalance}
            className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            {maskBalance ? (
              <EyeOff size={13} className="text-emerald-300" />
            ) : (
              <Eye size={13} className="text-emerald-300" />
            )}
            <span>{maskBalance ? 'Show Balance' : 'Mask Balance'}</span>
          </button>
        </div>
      </div>

      {/* Widget Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
        {/* System Medium Widget (329 x 155) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-200">systemMedium</span>
            <span className="font-mono-tabular">329 × 155 pt</span>
          </div>

          <div className="relative w-full max-w-[348px] h-[164px] rounded-[26px] overflow-hidden border border-white/15 shadow-[0_18px_48px_rgba(0,0,0,0.6)] p-3.5 flex flex-col justify-between bg-[#060812]">
            <img
              src={WALLPAPER_ASSET_URL}
              alt="Widget background"
              referrerPolicy="no-referrer"
              style={{ opacity: auraIntensity * 0.75 }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-[#050711]/55 backdrop-blur-md pointer-events-none" />

            {/* Triple row */}
            <div className="relative z-10 grid grid-cols-3 items-center divide-x divide-white/12 nh-glass rounded-2xl px-3 py-2">
              <div className="pr-2">
                <div className="flex items-center gap-1 text-[10px] text-slate-300">
                  <CloudMoon size={11} className="text-cyan-300" />
                  <span className="truncate">Pri Sector 7</span>
                </div>
                <p className="font-display text-xl font-bold text-white tabular-nums">{temp}</p>
              </div>
              <div className="px-2 text-center">
                <p className="text-[10px] text-slate-300">SlogPay</p>
                <p className="font-display text-lg font-bold text-[#4ade80] tabular-nums">
                  {balance}
                </p>
              </div>
              <div className="pl-2 text-right">
                <p className="text-[10px] text-slate-300">Alarm</p>
                <p className="font-display text-lg font-bold text-orange-400 tabular-nums">07:30</p>
              </div>
            </div>

            {/* Compact Now Playing strip */}
            <div className="relative z-10 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={ALBUM_ART_ASSET_URL}
                  alt="Horizon Drift cover"
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-lg object-cover border border-cyan-400/40 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold text-white truncate">
                    Horizon Drift (Midnight Mix)
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">Nyx Vance</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-7 h-7 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center shrink-0"
              >
                {isPlaying ? (
                  <Pause size={12} fill="currentColor" />
                ) : (
                  <Play size={12} fill="currentColor" className="ml-0.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* System Large Widget (329 x 345) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-medium text-slate-200">systemLarge</span>
            <span className="font-mono-tabular">329 × 345 pt</span>
          </div>

          <div className="relative w-full max-w-[348px] h-[348px] rounded-[28px] overflow-hidden border border-white/15 shadow-[0_20px_54px_rgba(0,0,0,0.65)] p-4 flex flex-col justify-between bg-[#060812]">
            <img
              src={WALLPAPER_ASSET_URL}
              alt="Large widget background"
              referrerPolicy="no-referrer"
              style={{ opacity: auraIntensity * 0.85 }}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute inset-0 bg-[#050711]/52 backdrop-blur-md pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#4ade80]">Horizon Drift OS</span>
              <span className="text-[11px] text-slate-300 tabular-nums">10:48 PM</span>
            </div>

            {/* Triple Glass Card */}
            <div className="relative z-10 grid grid-cols-3 items-center divide-x divide-white/12 nh-glass rounded-2xl px-3 py-2.5">
              <div className="pr-2">
                <div className="flex items-center gap-1 text-[10px] text-slate-300">
                  <CloudMoon size={11} className="text-cyan-300" />
                  <span className="truncate">Pri Sector 7</span>
                </div>
                <p className="font-display text-2xl font-bold text-white tabular-nums">{temp}</p>
              </div>
              <div className="px-2 text-center">
                <p className="text-[10px] text-slate-300">SlogPay</p>
                <p className="font-display text-xl font-bold text-[#4ade80] tabular-nums">
                  {balance}
                </p>
              </div>
              <div className="pl-2 text-right">
                <p className="text-[10px] text-slate-300">Alarm</p>
                <p className="font-display text-xl font-bold text-orange-400 tabular-nums">07:30</p>
              </div>
            </div>

            {/* Quick Launch Row */}
            <div className="relative z-10 grid grid-cols-4 gap-2 py-1">
              {GRID_APPS.slice(0, 4).map((app) => (
                <NeonAppIcon key={app.id} app={app} size={48} showLabel={true} />
              ))}
            </div>

            {/* Now Playing Card */}
            <div className="relative z-10 nh-glass rounded-2xl p-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={ALBUM_ART_ASSET_URL}
                  alt="Horizon Drift Midnight Mix"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover border border-cyan-400/40 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white truncate">
                    Horizon Drift (Midnight Mix)
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">Nyx Vance</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}
                className="w-8 h-8 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center shrink-0 shadow-[0_0_14px_rgba(45,212,191,0.65)]"
              >
                {isPlaying ? (
                  <Pause size={13} fill="currentColor" />
                ) : (
                  <Play size={13} fill="currentColor" className="ml-0.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
