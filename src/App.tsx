import { useEffect, useState } from 'react';
import { Download, Smartphone, LayoutGrid, Code2, Sparkles } from 'lucide-react';
import { IPhone13Frame } from './components/IPhone13Frame';
import { WidgetKitStudio } from './components/WidgetKitStudio';
import { RealIPhoneSetupPanel } from './components/RealIPhoneSetupPanel';
import { SwiftCodeViewer } from './components/SwiftCodeViewer';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { renderWallpaperDataUrl, triggerDataUrlDownload } from './utils/canvasExporter';

type StudioTab = 'widgets' | 'setup' | 'swift';
type MobilePane = 'phone' | 'studio';

export default function App() {
  const [studioTab, setStudioTab] = useState<StudioTab>('widgets');
  const [mobilePane, setMobilePane] = useState<MobilePane>('phone');
  const [isMobileOrStandalone, setIsMobileOrStandalone] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  // Shared live OS state synchronized between iPhone 13 Launcher, Geso AI & WidgetKit Previews
  const [isPlaying, setIsPlaying] = useState(false);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');
  const [maskBalance, setMaskBalance] = useState(false);
  const [auraIntensity, setAuraIntensity] = useState(0.95);
  const [exportingHeader, setExportingHeader] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (window.navigator as unknown as { standalone?: boolean }).standalone === true;
      setIsStandalone(standalone);
      setIsMobileOrStandalone(standalone || window.innerWidth < 1024);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const handleHeaderExportWallpaper = async () => {
    setExportingHeader(true);
    try {
      const url = await renderWallpaperDataUrl(1170, 2532);
      triggerDataUrlDownload(url, 'neon-horizon-os-iphone13-1170x2532.png');
    } finally {
      setExportingHeader(false);
    }
  };

  const selectStudioTab = (tab: StudioTab) => {
    setStudioTab(tab);
    setMobilePane('studio');
  };

  // True full-screen standalone PWA mode on iPhone 13 / mobile
  if (isStandalone && mobilePane === 'phone') {
    return (
      <div className="min-h-[100dvh] w-full bg-[#04050b] overflow-hidden">
        <IPhone13Frame
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          tempUnit={tempUnit}
          onToggleTempUnit={() => setTempUnit((u) => (u === 'C' ? 'F' : 'C'))}
          maskBalance={maskBalance}
          onToggleMaskBalance={() => setMaskBalance((m) => !m)}
          auraIntensity={auraIntensity}
          onChangeAuraIntensity={setAuraIntensity}
          onOpenExternalTab={(tab) => selectStudioTab(tab)}
          standaloneFullScreen={true}
        />
        <OfflineIndicator />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#05060b] text-slate-100 flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 (hidden when mobile OS screen is full-screen) */}
      <header
        className={`${
          isMobileOrStandalone && mobilePane === 'phone' ? 'hidden lg:block' : 'block'
        } sticky top-0 z-30 border-b border-white/10 bg-[#05060b]/85 backdrop-blur-xl pt-safe`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => setMobilePane('phone')}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            Neon Horizon OS
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <button
              type="button"
              onClick={() => setMobilePane('phone')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              iPhone 13 Screen
            </button>
            <button
              type="button"
              onClick={() => selectStudioTab('widgets')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                studioTab === 'widgets'
                  ? 'text-white underline underline-offset-8 decoration-cyan-400'
                  : ''
              }`}
            >
              WidgetKit
            </button>
            <button
              type="button"
              onClick={() => selectStudioTab('setup')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                studioTab === 'setup'
                  ? 'text-white underline underline-offset-8 decoration-cyan-400'
                  : ''
              }`}
            >
              iPhone Export
            </button>
            <button
              type="button"
              onClick={() => selectStudioTab('swift')}
              className={`hover:text-white transition-colors whitespace-nowrap shrink-0 ${
                studioTab === 'swift'
                  ? 'text-white underline underline-offset-8 decoration-cyan-400'
                  : ''
              }`}
            >
              SwiftUI Source
            </button>
          </nav>

          {/* Zone 3: In-App PWA Install CTA / Export CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              disabled={exportingHeader}
              onClick={handleHeaderExportWallpaper}
              className="hidden sm:flex px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 text-slate-950 text-xs font-semibold items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Download size={14} />
              <span>{exportingHeader ? 'Exporting...' : 'Export Wallpaper'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Section Switcher (< lg) */}
      <div
        className={`lg:hidden border-b border-white/10 bg-[#080a12]/95 backdrop-blur-lg px-3 py-2 flex items-center justify-between gap-2 ${
          mobilePane === 'phone' ? 'pt-safe' : ''
        }`}
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          <button
            type="button"
            onClick={() => setMobilePane('phone')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1 ${
              mobilePane === 'phone'
                ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-400'
            }`}
          >
            <Smartphone size={13} />
            <span>OS</span>
          </button>
          <button
            type="button"
            onClick={() => selectStudioTab('widgets')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1 ${
              mobilePane === 'studio' && studioTab === 'widgets'
                ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-400'
            }`}
          >
            <LayoutGrid size={13} />
            <span>Widgets</span>
          </button>
          <button
            type="button"
            onClick={() => selectStudioTab('setup')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1 ${
              mobilePane === 'studio' && studioTab === 'setup'
                ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-400'
            }`}
          >
            <Download size={13} />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={() => selectStudioTab('swift')}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1 ${
              mobilePane === 'studio' && studioTab === 'swift'
                ? 'bg-cyan-400/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-400'
            }`}
          >
            <Code2 size={13} />
            <span>Swift</span>
          </button>
        </div>

        <PWAInstallButton compact />
      </div>

      {/* Main Content Workbench */}
      <main
        className={`flex-1 w-full mx-auto ${
          isMobileOrStandalone && mobilePane === 'phone'
            ? 'p-0 flex flex-col'
            : 'max-w-7xl px-4 sm:px-6 py-6 lg:py-8'
        }`}
      >
        <div
          className={
            isMobileOrStandalone && mobilePane === 'phone'
              ? 'flex-1 flex flex-col'
              : 'grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-8 items-start'
          }
        >
          {/* Primary Focal Anchor: Interactive iPhone 13 (390x844) Neon Horizon OS */}
          <section
            aria-label="iPhone 13 Neon Horizon OS Simulator"
            className={`${
              mobilePane === 'phone' ? 'flex flex-1' : 'hidden lg:flex'
            } flex-col items-center`}
          >
            <IPhone13Frame
              isPlaying={isPlaying}
              onTogglePlay={() => setIsPlaying((p) => !p)}
              tempUnit={tempUnit}
              onToggleTempUnit={() => setTempUnit((u) => (u === 'C' ? 'F' : 'C'))}
              maskBalance={maskBalance}
              onToggleMaskBalance={() => setMaskBalance((m) => !m)}
              auraIntensity={auraIntensity}
              onChangeAuraIntensity={setAuraIntensity}
              onOpenExternalTab={(tab) => selectStudioTab(tab)}
              standaloneFullScreen={isMobileOrStandalone && mobilePane === 'phone'}
            />
            {!isMobileOrStandalone && (
              <p className="mt-3 text-xs text-slate-400 text-center">
                iPhone 13 Viewport (390 × 844 pt) · Drag Geso AI side handle or tap any module
              </p>
            )}
          </section>

          {/* Right Companion Studio (WidgetKit, Export Pack, SwiftUI Source) */}
          <section
            aria-label="Neon Horizon OS Studio"
            className={`${
              mobilePane === 'studio' ? 'block' : 'hidden lg:block'
            } space-y-6`}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-cyan-300 flex items-center gap-1.5">
                  <Sparkles size={13} />
                  <span>iOS 17+ PWA · Super Retina XDR · Safe-Area Ready</span>
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
                  Glassmorphic Gaming Interface &amp; WidgetKit Suite
                </h1>
                <p className="text-sm text-slate-400 max-w-2xl">
                  Install as a full-screen iPhone 13 PWA, drag the touch-smooth Geso AI side
                  button, inspect synchronized WidgetKit home screen cards, or export 512px PNG
                  icons and SwiftUI source files.
                </p>
              </div>
            </div>

            {/* Desktop Segmented Studio Tabs */}
            <div className="hidden lg:inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10">
              <button
                type="button"
                onClick={() => setStudioTab('widgets')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  studioTab === 'widgets'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutGrid size={14} />
                <span>WidgetKit Previews</span>
              </button>
              <button
                type="button"
                onClick={() => setStudioTab('setup')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  studioTab === 'setup'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Download size={14} />
                <span>Real iPhone Setup &amp; PNGs</span>
              </button>
              <button
                type="button"
                onClick={() => setStudioTab('swift')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  studioTab === 'swift'
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Code2 size={14} />
                <span>SwiftUI &amp; WidgetKit Code</span>
              </button>
            </div>

            {/* Active Studio Surface */}
            <div className="rounded-3xl bg-[#090c16]/90 border border-white/10 p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              {studioTab === 'widgets' && (
                <WidgetKitStudio
                  isPlaying={isPlaying}
                  onTogglePlay={() => setIsPlaying((p) => !p)}
                  tempUnit={tempUnit}
                  onToggleTempUnit={() => setTempUnit((u) => (u === 'C' ? 'F' : 'C'))}
                  maskBalance={maskBalance}
                  onToggleMaskBalance={() => setMaskBalance((m) => !m)}
                  auraIntensity={auraIntensity}
                />
              )}

              {studioTab === 'setup' && <RealIPhoneSetupPanel />}

              {studioTab === 'swift' && <SwiftCodeViewer />}
            </div>
          </section>
        </div>
      </main>

      <OfflineIndicator />
    </div>
  );
}
