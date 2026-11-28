import React, { useState, useEffect } from 'react';
import {
  Search,
  Layers,
  SlidersHorizontal,
  CloudMoon,
  Wifi,
  Signal,
  Pause,
  Play,
  FileSpreadsheet,
  Camera,
  X,
  Bluetooth,
  Moon,
  Sun,
  Volume2,
  Zap,
  ExternalLink,
  Download,
  Check,
  AlarmClock,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';
import { GRID_APPS, DOCK_APPS, ALL_APPS, NeonAppDef } from '../data/apps';
import { NeonAppIcon } from './NeonAppIcon';
import {
  WALLPAPER_ASSET_URL,
  ALBUM_ART_ASSET_URL,
  renderAppIconDataUrl,
  renderWallpaperDataUrl,
  triggerDataUrlDownload,
} from '../utils/canvasExporter';
import { horizonSynth } from '../utils/synthAudio';

import { GesoAIFloatingButton } from './GesoAIFloatingButton';
import { PWAInstallButton } from './PWAInstallButton';

interface IPhone13FrameProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  tempUnit: 'C' | 'F';
  onToggleTempUnit?: () => void;
  maskBalance: boolean;
  onToggleMaskBalance?: () => void;
  auraIntensity: number;
  onChangeAuraIntensity: (val: number) => void;
  onOpenExternalTab?: (tab: 'widgets' | 'setup' | 'swift') => void;
  standaloneFullScreen?: boolean;
}

export const IPhone13Frame: React.FC<IPhone13FrameProps> = ({
  isPlaying,
  onTogglePlay,
  tempUnit,
  onToggleTempUnit,
  maskBalance,
  onToggleMaskBalance,
  auraIntensity,
  onChangeAuraIntensity,
  onOpenExternalTab,
  standaloneFullScreen = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showControlCenter, setShowControlCenter] = useState(false);
  const [showAppSwitcher, setShowAppSwitcher] = useState(false);
  const [showSetupDrawer, setShowSetupDrawer] = useState(false);
  const [activeApp, setActiveApp] = useState<NeonAppDef | null>(null);
  const [showCameraView, setShowCameraView] = useState(false);

  // Interactive Control Center & Mini-app states
  const [wifiOn, setWifiOn] = useState(true);
  const [btOn, setBtOn] = useState(true);
  const [dndOn, setDndOn] = useState(false);
  const [cellular5G, setCellular5G] = useState(true);
  const [alarmEnabled, setAlarmEnabled] = useState(true);
  const [alarmTime, setAlarmTime] = useState('07:30');
  const [volume, setVolume] = useState(74);
  const [wallpaperBusy, setWallpaperBusy] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [calcDisplay, setCalcDisplay] = useState('030X');
  const [quickNote, setQuickNote] = useState(
    'Sector 7 Drift Finals — Tire pressure 31 PSI · Neon telemetry calibrated.'
  );
  const [wallpaperLoaded, setWallpaperLoaded] = useState(true);

  useEffect(() => {
    if (isPlaying) {
      horizonSynth.start();
    } else {
      horizonSynth.stop();
    }
    return () => horizonSynth.stop();
  }, [isPlaying]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const matchesQuery = (app: NeonAppDef) => {
    if (!normalizedQuery) return true;
    return (
      app.name.toLowerCase().includes(normalizedQuery) ||
      app.label.toLowerCase().includes(normalizedQuery) ||
      app.category.toLowerCase().includes(normalizedQuery) ||
      app.summary.toLowerCase().includes(normalizedQuery)
    );
  };

  const displayTemp = tempUnit === 'C' ? '22°C' : '72°F';
  const displayBalance = maskBalance ? '$••••' : '$4,898';

  const handleDownloadWallpaper = async () => {
    setWallpaperBusy(true);
    try {
      const url = await renderWallpaperDataUrl(1170, 2532);
      triggerDataUrlDownload(url, 'neon-horizon-os-iphone13-wallpaper.png');
      setDownloadedId('wallpaper');
      setTimeout(() => setDownloadedId(null), 2000);
    } finally {
      setWallpaperBusy(false);
    }
  };

  const handleDownloadSingleIcon = async (app: NeonAppDef) => {
    const url = await renderAppIconDataUrl(app, 512);
    triggerDataUrlDownload(url, `neon-horizon-${app.id}-512.png`);
    setDownloadedId(app.id);
    setTimeout(() => setDownloadedId(null), 1600);
  };

  const triggerIosScheme = (scheme: string) => {
    // Only navigate if real native scheme on mobile device; otherwise show feedback
    const isMobileIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobileIOS) {
      window.location.href = scheme;
    }
  };

  return (
    <div
      className={`relative mx-auto select-none ${
        standaloneFullScreen
          ? 'w-full min-h-[100dvh] flex flex-col'
          : 'w-[390px] h-[844px] shrink-0'
      }`}
    >
      {/* iPhone 13 Titanium / Midnight Outer Bezel (hidden in full-screen mobile PWA mode) */}
      <div
        className={
          standaloneFullScreen
            ? 'relative w-full flex-1 flex flex-col bg-[#04050b]'
            : 'relative w-full h-full rounded-[52px] p-[11px] bg-[#0b0d14] shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.14),inset_0_0_2px_rgba(255,255,255,0.22)]'
        }
      >
        {/* Hardware side buttons (desktop simulator only) */}
        {!standaloneFullScreen && (
          <>
            <div className="hidden sm:block absolute -left-[3px] top-[148px] w-[3px] h-[30px] rounded-l bg-slate-700/80" />
            <div className="hidden sm:block absolute -left-[3px] top-[198px] w-[3px] h-[54px] rounded-l bg-slate-700/80" />
            <div className="hidden sm:block absolute -left-[3px] top-[264px] w-[3px] h-[54px] rounded-l bg-slate-700/80" />
            <div className="hidden sm:block absolute -right-[3px] top-[214px] w-[3px] h-[82px] rounded-r bg-slate-700/80" />
          </>
        )}

        {/* Super Retina XDR 390x844 Inner Screen (with real safe-area-insets in full-screen mobile) */}
        <div
          className={`relative w-full overflow-hidden bg-[#04050b] flex flex-col justify-between ${
            standaloneFullScreen
              ? 'flex-1 min-h-[100dvh] pt-safe pb-safe pl-safe pr-safe'
              : 'h-full rounded-[42px]'
          }`}
        >
          {/* Fluid Glowing Neon Wave Wallpaper Layer */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{ opacity: auraIntensity }}
          >
            {wallpaperLoaded ? (
              <img
                src={WALLPAPER_ASSET_URL}
                alt="Neon Horizon OS Fluid Wave Wallpaper"
                referrerPolicy="no-referrer"
                onError={() => setWallpaperLoaded(false)}
                className="w-full h-full object-cover scale-[1.03] animate-wave-drift"
              />
            ) : null}
            {/* Luminous fallback / multi-layer CSS wave glow */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 22% 18%, rgba(37, 99, 235, 0.34), transparent 45%), radial-gradient(circle at 78% 36%, rgba(217, 70, 239, 0.28), transparent 46%), radial-gradient(circle at 30% 72%, rgba(14, 165, 233, 0.26), transparent 45%), radial-gradient(circle at 76% 80%, rgba(249, 115, 22, 0.26), transparent 42%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#04050b]/45 via-transparent to-[#04050b]/65" />
          </div>

          {/* iPhone 13 Top Notch (desktop simulator only; real iPhone uses hardware notch + safe-area) */}
          {!standaloneFullScreen && (
            <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-30 w-[160px] h-[28px] bg-[#06070c] rounded-b-[18px] flex items-center justify-center gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.7)]">
              <span className="w-11 h-1 rounded-full bg-slate-800" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#11192e] ring-1 ring-slate-700/60" />
            </div>
          )}

          {/* 1. STATUS BAR + TOP DYNAMIC PILL */}
          <div className="relative z-20 pt-2.5 px-4">
            {!standaloneFullScreen && (
              <div className="flex items-center justify-between text-[12px] font-semibold tracking-tight text-white">
                {/* Left: 10:48 PM + small teal dot */}
                <div className="flex items-center gap-1.5 w-[92px]">
                  <span className="tabular-nums text-white/95">10:48 PM</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2dd4bf] shadow-[0_0_8px_#2dd4bf]" />
                </div>

                {/* Right: Yellow network icon, Wi-Fi icon, battery icon with 5% */}
                <div className="flex items-center justify-end gap-1.5 w-[98px]">
                  <Signal
                    size={13}
                    strokeWidth={2.4}
                    className={
                      cellular5G
                        ? 'text-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.7)]'
                        : 'text-white/30'
                    }
                  />
                  <Wifi
                    size={13}
                    strokeWidth={2.3}
                    className={wifiOn ? 'text-white' : 'text-white/30'}
                  />
                  <div className="flex items-center gap-1">
                    <div className="relative w-[22px] h-[11px] rounded-[3px] border border-white/65 p-[1.5px] flex items-center">
                      <div className="h-full w-[22%] rounded-[1px] bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                      <span className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-[5px] rounded-r bg-white/65" />
                    </div>
                    <span className="text-[11px] font-bold text-red-400 tabular-nums">5%</span>
                  </div>
                </div>
              </div>
            )}

            {/* Center floating pill badge below notch: [green circle icon] Horizon Drift */}
            <div className={`${standaloneFullScreen ? 'mt-1' : 'mt-2.5'} flex justify-center`}>
              <button
                type="button"
                onClick={onTogglePlay}
                className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#091213]/80 backdrop-blur-xl border border-[#34ff7a]/65 shadow-[0_0_18px_rgba(52,255,122,0.3)] hover:scale-[1.03] active:scale-95 transition-transform"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-[#34ff7a]/20 border border-[#34ff7a] flex items-center justify-center">
                  <span
                    className={`w-1.5 h-1.5 rounded-full bg-[#34ff7a] ${
                      isPlaying ? 'animate-ping' : ''
                    }`}
                  />
                </span>
                <span className="text-[11.5px] font-semibold tracking-wide text-[#4ade80] drop-shadow-[0_0_8px_rgba(52,255,122,0.65)]">
                  Horizon Drift
                </span>
              </button>
            </div>
          </div>

          {/* MAIN INTERACTIVE VERTICAL STACK */}
          <div className="relative z-10 flex-1 flex flex-col justify-between px-3.5 pt-2.5 pb-2">
            {/* 2. SPOTLIGHT SEARCH & CONTROLS ROW */}
            <div className="flex items-center gap-2">
              <div className="nh-glass flex-1 h-[40px] rounded-[14px] px-3 flex items-center gap-2 focus-within:border-cyan-400/60 transition-colors">
                <Search size={14} className="text-slate-300/75 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pri Spotlight: search apps, 030X, files..."
                  className="w-full bg-transparent text-[11.5px] text-white placeholder:text-slate-300/60 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="text-slate-400 hover:text-white"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowControlCenter(false);
                  setShowAppSwitcher((v) => !v);
                }}
                aria-label="Open app window switcher"
                className="nh-glass w-[38px] h-[40px] rounded-[13px] flex items-center justify-center text-white/85 hover:text-white hover:border-white/30 active:scale-95 transition-all shrink-0"
              >
                <Layers size={15} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowAppSwitcher(false);
                  setShowControlCenter((v) => !v);
                }}
                className="h-[40px] px-3 rounded-full bg-teal-500/20 backdrop-blur-xl border border-teal-400/65 text-teal-300 text-[11.5px] font-semibold flex items-center gap-1.5 shadow-[0_0_18px_rgba(45,212,191,0.32)] hover:bg-teal-500/30 active:scale-95 transition-all shrink-0"
              >
                <SlidersHorizontal size={12} />
                <span>Controls</span>
              </button>
            </div>

            {/* 3. TRIPLE WIDGET ROW (3-Column Split) */}
            <div className="nh-glass rounded-[20px] px-3 py-2.5 grid grid-cols-3 items-center divide-x divide-white/12">
              {/* Left: Weather */}
              <button
                type="button"
                onClick={() => setActiveApp(GRID_APPS.find((a) => a.id === 'weather') ?? null)}
                className="flex flex-col items-start pr-2 text-left hover:opacity-90 transition-opacity"
              >
                <div className="flex items-center gap-1 text-[10.5px] font-medium text-slate-200/80">
                  <CloudMoon size={12} className="text-cyan-300 shrink-0" />
                  <span className="truncate">Pri Sector 7</span>
                </div>
                <span className="font-display text-[23px] font-bold leading-tight text-white tabular-nums mt-0.5">
                  {displayTemp}
                </span>
              </button>

              {/* Middle: SlogPay */}
              <button
                type="button"
                onClick={() => setActiveApp(GRID_APPS.find((a) => a.id === 'slogpay') ?? null)}
                className="flex flex-col items-center px-2 text-center hover:opacity-90 transition-opacity"
              >
                <span className="text-[10.5px] font-medium text-slate-200/75">SlogPay</span>
                <span className="font-display text-[21px] font-bold leading-tight text-[#4ade80] tabular-nums mt-0.5 drop-shadow-[0_0_12px_rgba(74,222,128,0.65)]">
                  {displayBalance}
                </span>
              </button>

              {/* Right: Alarm */}
              <button
                type="button"
                onClick={() => setActiveApp(GRID_APPS.find((a) => a.id === 'clock') ?? null)}
                className="flex flex-col items-end pl-2 text-right hover:opacity-90 transition-opacity"
              >
                <span className="text-[10.5px] font-medium text-slate-200/75">Alarm</span>
                <span className="font-display text-[21px] font-bold leading-tight text-orange-400 tabular-nums mt-0.5 drop-shadow-[0_0_12px_rgba(251,146,60,0.65)]">
                  {alarmTime}
                </span>
              </button>
            </div>

            {/* 4. APP GRID (4x3 Squircle Neon Icons) */}
            <div className="grid grid-cols-4 gap-x-2.5 gap-y-3.5 py-1">
              {GRID_APPS.map((app) => (
                <NeonAppIcon
                  key={app.id}
                  app={app}
                  size={56}
                  dimmed={normalizedQuery.length > 0 && !matchesQuery(app)}
                  onClick={() => setActiveApp(app)}
                />
              ))}
            </div>

            {/* 5. NOW PLAYING MUSIC PLAYER WIDGET */}
            <div
              className="nh-glass rounded-[20px] px-3 py-2.5 flex items-center justify-between gap-2.5"
              style={{
                borderColor: isPlaying
                  ? 'rgba(34, 211, 238, 0.45)'
                  : 'rgba(255, 255, 255, 0.14)',
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative w-11 h-11 rounded-[12px] overflow-hidden shrink-0 border border-cyan-300/40 shadow-[0_0_16px_rgba(34,211,238,0.45)] bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                  <img
                    src={ALBUM_ART_ASSET_URL}
                    alt="Horizon Drift Midnight Mix cover"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-cyan-500/20 mix-blend-overlay" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-[12.5px] font-bold text-white truncate">
                      Horizon Drift (Midnight Mix)
                    </p>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-[11px] font-medium text-slate-300/75 truncate">
                      Nyx Vance
                    </p>
                    {isPlaying && (
                      <div className="flex items-end gap-[2px] h-2.5" aria-hidden="true">
                        <span className="w-[2px] h-2 bg-cyan-400 rounded-full animate-pulse" />
                        <span className="w-[2px] h-2.5 bg-teal-300 rounded-full animate-pulse" />
                        <span className="w-[2px] h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause Horizon Drift' : 'Play Horizon Drift'}
                className="w-9 h-9 rounded-full bg-teal-400/95 hover:bg-teal-300 text-slate-950 flex items-center justify-center shrink-0 shadow-[0_0_18px_rgba(45,212,191,0.7)] active:scale-90 transition-all"
              >
                {isPlaying ? (
                  <Pause size={15} fill="currentColor" strokeWidth={2.5} />
                ) : (
                  <Play size={15} fill="currentColor" className="ml-0.5" />
                )}
              </button>
            </div>

            {/* 6. FLOATING DOCK */}
            <div className="nh-glass-dock rounded-[26px] px-4 py-2.5 flex items-center justify-between">
              {DOCK_APPS.map((app) => (
                <NeonAppIcon
                  key={app.id}
                  app={app}
                  size={54}
                  showLabel={false}
                  dimmed={normalizedQuery.length > 0 && !matchesQuery(app)}
                  onClick={() => {
                    if (app.id === 'dock-settings') {
                      setShowSetupDrawer(true);
                    } else {
                      setActiveApp(app);
                    }
                  }}
                />
              ))}
            </div>
          </div>

          {/* 7. BOTTOM OS BAR (Home indicator + faint utility icons) */}
          <div className="relative z-20 px-6 pb-2.5 pt-0.5 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowSetupDrawer(true)}
              title="Setup on Real iPhone (Export Icons & Wallpaper)"
              aria-label="Open Real iPhone Setup & Export"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-cyan-300 hover:bg-white/10 transition-colors"
            >
              <FileSpreadsheet size={15} />
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveApp(null);
                setShowControlCenter(false);
                setShowAppSwitcher(false);
                setShowSetupDrawer(false);
                setShowCameraView(false);
              }}
              aria-label="Home indicator"
              className="w-[126px] h-[5px] rounded-full bg-white/85 hover:bg-white transition-colors"
            />

            <button
              type="button"
              onClick={() => setShowCameraView(true)}
              title="Open Neon Camera"
              aria-label="Open Camera"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-cyan-300 hover:bg-white/10 transition-colors"
            >
              <Camera size={15} />
            </button>
          </div>

          {/* OVERLAY: CONTROL CENTER */}
          {showControlCenter && (
            <div className="absolute inset-0 z-40 bg-black/65 backdrop-blur-2xl p-5 pt-12 flex flex-col justify-between animate-[fadeIn_150ms_ease-out]">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[11px] font-medium text-cyan-300">Neon Horizon OS</p>
                    <h3 className="font-display text-lg font-bold text-white">Control Center</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowControlCenter(false)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Connectivity 2x2 Grid */}
                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  <button
                    type="button"
                    onClick={() => setWifiOn((v) => !v)}
                    className={`p-3 rounded-2xl border flex items-center gap-2.5 transition-all ${
                      wifiOn
                        ? 'bg-cyan-500/20 border-cyan-400/60 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <Wifi size={18} className={wifiOn ? 'text-cyan-300' : ''} />
                    <div className="text-left">
                      <p className="text-xs font-semibold">Wi-Fi</p>
                      <p className="text-[10px] opacity-75">{wifiOn ? 'Sector7-6G' : 'Off'}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setBtOn((v) => !v)}
                    className={`p-3 rounded-2xl border flex items-center gap-2.5 transition-all ${
                      btOn
                        ? 'bg-blue-500/20 border-blue-400/60 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <Bluetooth size={18} className={btOn ? 'text-blue-300' : ''} />
                    <div className="text-left">
                      <p className="text-xs font-semibold">Bluetooth</p>
                      <p className="text-[10px] opacity-75">{btOn ? 'Pods Connected' : 'Off'}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCellular5G((v) => !v)}
                    className={`p-3 rounded-2xl border flex items-center gap-2.5 transition-all ${
                      cellular5G
                        ? 'bg-amber-500/20 border-amber-400/60 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <Zap size={18} className={cellular5G ? 'text-amber-300' : ''} />
                    <div className="text-left">
                      <p className="text-xs font-semibold">5G Ultra</p>
                      <p className="text-[10px] opacity-75">{cellular5G ? 'Active' : 'Paused'}</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDndOn((v) => !v)}
                    className={`p-3 rounded-2xl border flex items-center gap-2.5 transition-all ${
                      dndOn
                        ? 'bg-purple-500/25 border-purple-400/65 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    <Moon size={18} className={dndOn ? 'text-purple-300' : ''} />
                    <div className="text-left">
                      <p className="text-xs font-semibold">Focus</p>
                      <p className="text-[10px] opacity-75">{dndOn ? 'Gaming Mode' : 'Off'}</p>
                    </div>
                  </button>
                </div>

                {/* Aura & Volume Sliders */}
                <div className="nh-glass rounded-2xl p-3.5 space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="flex items-center gap-1.5 text-slate-200 font-medium">
                        <Sun size={13} className="text-amber-300" />
                        Neon Wave Aura
                      </span>
                      <span className="tabular-nums text-cyan-300 font-mono-tabular">
                        {Math.round(auraIntensity * 100)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.35}
                      max={1}
                      step={0.05}
                      value={auraIntensity}
                      onChange={(e) => onChangeAuraIntensity(parseFloat(e.target.value))}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="flex items-center gap-1.5 text-slate-200 font-medium">
                        <Volume2 size={13} className="text-teal-300" />
                        Synth Output
                      </span>
                      <span className="tabular-nums text-teal-300 font-mono-tabular">{volume}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-full accent-teal-400 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowControlCenter(false);
                  setShowSetupDrawer(true);
                }}
                className="w-full py-3 rounded-2xl bg-cyan-400/90 hover:bg-cyan-300 text-slate-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download size={14} />
                <span>Setup on Real iPhone 13</span>
              </button>
            </div>
          )}

          {/* OVERLAY: WINDOW STACK / APP SWITCHER */}
          {showAppSwitcher && (
            <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-2xl p-5 pt-12 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-bold text-white">Active Windows</h3>
                <button
                  type="button"
                  onClick={() => setShowAppSwitcher(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="space-y-3 overflow-y-auto pr-1">
                {[
                  GRID_APPS[2], // SlogPay
                  GRID_APPS[7], // Weather
                  GRID_APPS[3], // Clock
                  DOCK_APPS[2], // Browser
                ].map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      setShowAppSwitcher(false);
                      setActiveApp(app);
                    }}
                    className="w-full nh-glass rounded-2xl p-3.5 flex items-center justify-between hover:border-cyan-400/50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <NeonAppIcon app={app} size={42} showLabel={false} />
                      <div>
                        <p className="text-sm font-semibold text-white">{app.name}</p>
                        <p className="text-[11px] text-slate-300/75 line-clamp-1">{app.summary}</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* OVERLAY: MINI-APP MODAL SHEET */}
          {activeApp && (
            <div className="absolute inset-0 z-40 bg-black/70 backdrop-blur-2xl p-4 pt-11 flex flex-col justify-between">
              <div className="flex flex-col flex-1 overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <NeonAppIcon app={activeApp} size={40} showLabel={false} />
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {activeApp.name}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        {activeApp.category} · {activeApp.iosScheme}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveApp(null)}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Tailored Mini-App Body */}
                <div className="mt-4 space-y-3 flex-1">
                  {activeApp.id === 'slogpay' && (
                    <div className="space-y-3">
                      <div className="nh-glass rounded-2xl p-4">
                        <p className="text-xs text-slate-400">Available Vault Balance</p>
                        <p className="font-display text-3xl font-bold text-[#4ade80] tabular-nums mt-1">
                          {displayBalance}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Pri Sector 7 Neon Card •••• 030X
                        </p>
                      </div>
                      <div className="nh-glass rounded-2xl p-3 space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-200">Horizon Drift Pass</span>
                          <span className="text-red-400 font-mono-tabular">-$24.00</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-200">Nyx Vance Studio Payout</span>
                          <span className="text-[#4ade80] font-mono-tabular">+$640.00</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeApp.id === 'clock' && (
                    <div className="nh-glass rounded-2xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlarmClock size={18} className="text-orange-400" />
                          <span className="text-sm font-semibold text-white">Morning Drift</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAlarmEnabled((v) => !v)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            alarmEnabled
                              ? 'bg-orange-500 text-slate-950'
                              : 'bg-white/10 text-slate-300'
                          }`}
                        >
                          {alarmEnabled ? 'Enabled' : 'Paused'}
                        </button>
                      </div>
                      <input
                        type="time"
                        value={alarmTime}
                        onChange={(e) => setAlarmTime(e.target.value)}
                        className="w-full bg-black/40 border border-white/15 rounded-xl px-3 py-2 text-xl font-bold text-orange-300 tabular-nums"
                      />
                    </div>
                  )}

                  {activeApp.id === 'weather' && (
                    <div className="nh-glass rounded-2xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-cyan-300 font-medium">Pri Sector 7</p>
                          <p className="font-display text-4xl font-bold text-white tabular-nums">
                            {displayTemp}
                          </p>
                        </div>
                        <CloudMoon size={40} className="text-pink-400" />
                      </div>
                      <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center text-xs">
                        <div>
                          <p className="text-slate-400">Humidity</p>
                          <p className="font-semibold text-white">48%</p>
                        </div>
                        <div>
                          <p className="text-slate-400">Wind</p>
                          <p className="font-semibold text-white">12 km/h</p>
                        </div>
                        <div>
                          <p className="text-slate-400">UV Index</p>
                          <p className="font-semibold text-white">0 Low</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeApp.id === 'notes' && (
                    <div className="nh-glass rounded-2xl p-3">
                      <p className="text-xs font-semibold text-amber-300 mb-2">
                        Quick Field Note
                      </p>
                      <textarea
                        rows={5}
                        value={quickNote}
                        onChange={(e) => setQuickNote(e.target.value)}
                        className="w-full bg-black/30 border border-white/10 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  )}

                  {activeApp.id === 'tools' && (
                    <div className="nh-glass rounded-2xl p-3 space-y-2.5">
                      <div className="bg-black/50 rounded-xl px-3 py-2 text-right font-mono-tabular text-lg font-bold text-amber-200">
                        {calcDisplay}
                      </div>
                      <div className="grid grid-cols-4 gap-1.5">
                        {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', 'C', '0', '=', '+'].map(
                          (key) => (
                            <button
                              key={key}
                              type="button"
                              onClick={() => {
                                if (key === 'C') setCalcDisplay('0');
                                else if (key === '=') {
                                  try {
                                    // Safe simple arithmetic parser for calculator keys
                                    const sanitized = calcDisplay.replace(/[^0-9+\-*/.]/g, '');
                                    if (sanitized) {
                                      const result = Function(`"use strict"; return (${sanitized})`)();
                                      setCalcDisplay(String(result));
                                    }
                                  } catch {
                                    setCalcDisplay('ERR');
                                  }
                                } else {
                                  setCalcDisplay((prev) =>
                                    prev === '0' || prev === '030X' || prev === 'ERR'
                                      ? key
                                      : prev + key
                                  );
                                }
                              }}
                              className="py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
                            >
                              {key}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  )}

                  {!['slogpay', 'clock', 'weather', 'notes', 'tools'].includes(activeApp.id) && (
                    <div className="nh-glass rounded-2xl p-4 space-y-2.5">
                      <p className="text-xs font-semibold text-cyan-300">Module Ready</p>
                      <p className="text-sm text-white font-medium">{activeApp.summary}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Optimized for iPhone 13 (390×844 pts) with Neon Horizon OS glassmorphic
                        chrome and native iOS URL scheme binding.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => triggerIosScheme(activeApp.iosScheme)}
                  className="flex-1 py-2.5 rounded-xl bg-cyan-400/90 hover:bg-cyan-300 text-slate-950 font-semibold text-xs flex items-center justify-center gap-1.5"
                >
                  <ExternalLink size={13} />
                  <span>Open {activeApp.iosScheme}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveApp(null)}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {/* OVERLAY: CAMERA VIEWFINDER */}
          {showCameraView && (
            <div className="absolute inset-0 z-40 bg-[#04060d] p-5 pt-12 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-300">Neon Night Raw · 12MP</span>
                <button
                  type="button"
                  onClick={() => setShowCameraView(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="relative flex-1 my-4 rounded-3xl overflow-hidden border border-cyan-400/30 bg-gradient-to-br from-indigo-950 via-slate-950 to-fuchsia-950 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full border border-cyan-400/40 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>
                <span className="absolute bottom-3 text-[11px] text-slate-300/80 font-mono-tabular">
                  f/1.6 · 1/60s · ISO 400
                </span>
              </div>
              <div className="flex justify-center pb-2">
                <button
                  type="button"
                  onClick={() => setShowCameraView(false)}
                  className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center"
                >
                  <span className="w-12 h-12 rounded-full bg-white active:scale-90 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {/* OVERLAY: SETUP ON REAL IPHONE DRAWER */}
          {showSetupDrawer && (
            <div className="absolute inset-0 z-40 bg-black/80 backdrop-blur-2xl p-4 pt-11 flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div>
                  <p className="text-[11px] font-semibold text-cyan-300">Apple Shortcuts Pack</p>
                  <h3 className="font-display text-base font-bold text-white">
                    Setup on Real iPhone 13
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSetupDrawer(false)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-3 space-y-3 overflow-y-auto flex-1 pr-1">
                <div className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white">Install as Full-Screen PWA</p>
                    <p className="text-[10px] text-slate-400">Adds Neon Horizon OS icon to Home Screen</p>
                  </div>
                  <PWAInstallButton compact />
                </div>

                <button
                  type="button"
                  disabled={wallpaperBusy}
                  onClick={handleDownloadWallpaper}
                  className="w-full py-3 px-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-between shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                >
                  <span>
                    {downloadedId === 'wallpaper'
                      ? 'Wallpaper PNG Downloaded!'
                      : 'Download 1170×2532 Wallpaper PNG'}
                  </span>
                  {downloadedId === 'wallpaper' ? <Check size={15} /> : <Download size={15} />}
                </button>

                <div className="nh-glass rounded-2xl p-3">
                  <p className="text-xs font-semibold text-white mb-2">
                    Tap any icon to export 512×512 PNG
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {ALL_APPS.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => handleDownloadSingleIcon(app)}
                        className="flex flex-col items-center gap-1 p-1.5 rounded-xl hover:bg-white/10 transition-colors"
                      >
                        <NeonAppIcon app={app} size={40} showLabel={false} />
                        <span className="text-[10px] text-slate-300 truncate max-w-[54px]">
                          {downloadedId === app.id ? 'Saved' : app.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {onOpenExternalTab && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowSetupDrawer(false);
                      onOpenExternalTab('swift');
                    }}
                    className="w-full py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-cyan-200 font-medium flex items-center justify-between"
                  >
                    <span>Open Xcode SwiftUI & WidgetKit Source</span>
                    <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TOUCH-SMOOTH FLOATING GESO AI SIDE BUTTON & OVERLAY */}
          <GesoAIFloatingButton
            isPlaying={isPlaying}
            onTogglePlay={onTogglePlay}
            onOpenControls={() => {
              setShowAppSwitcher(false);
              setShowControlCenter(true);
            }}
            tempUnit={tempUnit}
            onToggleTempUnit={onToggleTempUnit}
            maskBalance={maskBalance}
            onToggleMaskBalance={onToggleMaskBalance}
          />
        </div>
      </div>
    </div>
  );
};
