import React from 'react';
import {
  Home,
  Play,
  CreditCard,
  Clock,
  Globe,
  MessageCircle,
  Cloud,
  Phone,
  Settings,
} from 'lucide-react';
import { NeonAppDef } from '../data/apps';

interface NeonAppIconProps {
  app: NeonAppDef;
  size?: number;
  showLabel?: boolean;
  onClick?: () => void;
  dimmed?: boolean;
}

export const NeonAppIcon: React.FC<NeonAppIconProps> = ({
  app,
  size = 56,
  showLabel = true,
  onClick,
  dimmed = false,
}) => {
  const renderGlyph = () => {
    const iconClass = 'text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]';
    switch (app.glyph) {
      case 'home':
        return <Home size={size * 0.46} strokeWidth={2.2} className={iconClass} />;
      case 'play':
        return (
          <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-white/90 shadow-inner">
            <Play size={size * 0.28} fill="white" className="text-white ml-0.5" />
          </div>
        );
      case 'card':
        return <CreditCard size={size * 0.45} strokeWidth={2.2} className={iconClass} />;
      case 'clock':
        return <Clock size={size * 0.46} strokeWidth={2.2} className={iconClass} />;
      case 'globe':
        return <Globe size={size * 0.46} strokeWidth={2.1} className={iconClass} />;
      case 'bubble':
        return (
          <MessageCircle
            size={size * 0.46}
            strokeWidth={2.2}
            fill="rgba(255,255,255,0.22)"
            className={iconClass}
          />
        );
      case 'photos-badge':
        return (
          <div className="relative flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-white/90 bg-white/15 flex items-center justify-center shadow-sm">
              <span className="font-display font-extrabold text-sm text-white leading-none">
                1
              </span>
            </div>
          </div>
        );
      case 'cloud':
        return (
          <Cloud
            size={size * 0.48}
            strokeWidth={2.1}
            fill="rgba(255,255,255,0.25)"
            className={iconClass}
          />
        );
      case 'calendar-28':
        return (
          <span className="font-display font-extrabold text-[22px] leading-none tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)] tabular-nums">
            28
          </span>
        );
      case 'notes-lines':
        return (
          <div className="w-7 h-8 rounded-[5px] border-2 border-white/90 bg-white/15 flex flex-col justify-center gap-1 px-1.5">
            <span className="block h-[2px] w-full bg-white rounded-full" />
            <span className="block h-[2px] w-full bg-white rounded-full" />
            <span className="block h-[2px] w-3/4 bg-white rounded-full" />
          </div>
        );
      case 'grid-dots':
        return (
          <div className="grid grid-cols-3 gap-1.5">
            {Array.from({ length: 9 }).map((_, idx) => (
              <span
                key={idx}
                className="w-1.5 h-1.5 rounded-full bg-white/95 shadow-sm"
              />
            ))}
          </div>
        );
      case 'waveform':
        return (
          <div className="flex items-center gap-[3px] h-7">
            {[42, 78, 100, 58, 86, 46].map((pct, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full bg-white shadow-sm"
                style={{ height: `${pct}%` }}
              />
            ))}
          </div>
        );
      case 'phone':
        return (
          <Phone
            size={size * 0.45}
            strokeWidth={2.2}
            fill="rgba(255,255,255,0.2)"
            className={iconClass}
          />
        );
      case 'bubble-lines':
        return (
          <div className="relative flex items-center justify-center w-8 h-7 rounded-[10px] border-2 border-white/95 bg-white/15">
            <div className="flex flex-col gap-[3px] w-4">
              <span className="h-[2px] w-full bg-white rounded-full" />
              <span className="h-[2px] w-2.5 bg-white rounded-full" />
            </div>
          </div>
        );
      case 'vortex':
        return (
          <svg
            width={size * 0.54}
            height={size * 0.54}
            viewBox="0 0 36 36"
            fill="none"
            className={iconClass}
          >
            <path
              d="M18 5C25.18 5 31 10.82 31 18C31 23.85 27.14 28.8 21.82 30.43"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M18 31C10.82 31 5 25.18 5 18C5 12.15 8.86 7.2 14.18 5.57"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M18 10C22.42 10 26 13.58 26 18C26 21.6 23.62 24.64 20.35 25.65"
              stroke="white"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18" r="2.6" fill="white" />
          </svg>
        );
      case 'gear':
        return <Settings size={size * 0.48} strokeWidth={2.1} className={iconClass} />;
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex flex-col items-center gap-1.5 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl transition-all duration-150 ${
        dimmed ? 'opacity-25 scale-95' : 'opacity-100 hover:scale-[1.05] active:scale-95'
      }`}
      aria-label={app.name}
    >
      <div
        className="relative flex items-center justify-center rounded-[15px] transition-transform duration-150"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          background: `linear-gradient(145deg, ${app.gradientStart} 0%, ${app.gradientEnd} 100%)`,
          boxShadow: `0 6px 18px ${app.glowColor}, inset 0 1px 1px rgba(255,255,255,0.38)`,
          border: `1px solid ${app.borderGlow}`,
        }}
      >
        <div className="pointer-events-none absolute inset-x-1 top-0.5 h-1/3 rounded-t-[13px] bg-gradient-to-b from-white/25 to-transparent" />
        {renderGlyph()}
      </div>
      {showLabel && (
        <span className="text-[11px] font-medium tracking-tight text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] leading-tight whitespace-nowrap max-w-[68px] truncate">
          {app.label}
        </span>
      )}
    </button>
  );
};
