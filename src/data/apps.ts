export type AppIconGlyph =
  | 'home'
  | 'play'
  | 'card'
  | 'clock'
  | 'globe'
  | 'bubble'
  | 'photos-badge'
  | 'cloud'
  | 'calendar-28'
  | 'notes-lines'
  | 'grid-dots'
  | 'waveform'
  | 'phone'
  | 'bubble-lines'
  | 'vortex'
  | 'gear';

export interface NeonAppDef {
  id: string;
  name: string;
  label: string;
  placement: 'grid' | 'dock';
  row?: 1 | 2 | 3;
  glyph: AppIconGlyph;
  gradientStart: string;
  gradientEnd: string;
  glowColor: string;
  borderGlow: string;
  iosScheme: string;
  summary: string;
  category: string;
}

export const GRID_APPS: NeonAppDef[] = [
  // Row 1
  {
    id: 'realestate',
    name: 'RealEstate',
    label: 'RealEstate',
    placement: 'grid',
    row: 1,
    glyph: 'home',
    gradientStart: '#18c964',
    gradientEnd: '#065f36',
    glowColor: 'rgba(24, 201, 100, 0.55)',
    borderGlow: 'rgba(110, 231, 183, 0.45)',
    iosScheme: 'maps://?q=Pri+Sector+7+Properties',
    summary: 'Pri Sector 7 Skyline Lofts & Penthouse Listings',
    category: 'Property',
  },
  {
    id: 'tikyok',
    name: 'Tikyok',
    label: 'Tikyok',
    placement: 'grid',
    row: 1,
    glyph: 'play',
    gradientStart: '#1d4ed8',
    gradientEnd: '#091434',
    glowColor: 'rgba(59, 130, 246, 0.55)',
    borderGlow: 'rgba(96, 165, 250, 0.45)',
    iosScheme: 'tiktok://',
    summary: 'Short-Form Neon Gaming Clips & Drift Reels',
    category: 'Media',
  },
  {
    id: 'slogpay',
    name: 'SlogPay',
    label: 'SlogPay',
    placement: 'grid',
    row: 1,
    glyph: 'card',
    gradientStart: '#6366f1',
    gradientEnd: '#312e81',
    glowColor: 'rgba(99, 102, 241, 0.58)',
    borderGlow: 'rgba(165, 180, 252, 0.45)',
    iosScheme: 'shoebox://',
    summary: 'Instant Neon Credits, Cards & $4,898 Vault',
    category: 'Finance',
  },
  {
    id: 'clock',
    name: 'Clock',
    label: 'Clock',
    placement: 'grid',
    row: 1,
    glyph: 'clock',
    gradientStart: '#ea580c',
    gradientEnd: '#521b04',
    glowColor: 'rgba(249, 115, 22, 0.55)',
    borderGlow: 'rgba(253, 186, 116, 0.45)',
    iosScheme: 'clock-alarm://',
    summary: '07:30 Morning Drift Alarm & Sector Timers',
    category: 'Utilities',
  },

  // Row 2
  {
    id: 'golg',
    name: 'Golg',
    label: 'Golg',
    placement: 'grid',
    row: 2,
    glyph: 'globe',
    gradientStart: '#0ea5e9',
    gradientEnd: '#1d4ed8',
    glowColor: 'rgba(14, 165, 233, 0.58)',
    borderGlow: 'rgba(125, 211, 252, 0.5)',
    iosScheme: 'https://',
    summary: 'Hyper-Fast Spatial Web Search & Sector Index',
    category: 'Internet',
  },
  {
    id: 'messages-green',
    name: 'Messages',
    label: 'Messages',
    placement: 'grid',
    row: 2,
    glyph: 'bubble',
    gradientStart: '#22ff88',
    gradientEnd: '#059669',
    glowColor: 'rgba(34, 255, 136, 0.55)',
    borderGlow: 'rgba(167, 243, 208, 0.5)',
    iosScheme: 'sms://',
    summary: 'Encrypted Squad Channels & Direct Comms',
    category: 'Social',
  },
  {
    id: 'photos',
    name: 'Photos',
    label: 'Photos',
    placement: 'grid',
    row: 2,
    glyph: 'photos-badge',
    gradientStart: '#f97316',
    gradientEnd: '#0f766e',
    glowColor: 'rgba(249, 115, 22, 0.52)',
    borderGlow: 'rgba(253, 186, 116, 0.45)',
    iosScheme: 'photos-redirect://',
    summary: '1 New Raw Capture in Horizon Night Gallery',
    category: 'Gallery',
  },
  {
    id: 'weather',
    name: 'Weather',
    label: 'Weather',
    placement: 'grid',
    row: 2,
    glyph: 'cloud',
    gradientStart: '#ec4899',
    gradientEnd: '#881337',
    glowColor: 'rgba(236, 72, 153, 0.58)',
    borderGlow: 'rgba(249, 168, 212, 0.45)',
    iosScheme: 'weather://',
    summary: 'Pri Sector 7 Atmosphere · 22°C Clear Night',
    category: 'Weather',
  },

  // Row 3
  {
    id: 'calendar',
    name: 'Calendar',
    label: '28',
    placement: 'grid',
    row: 3,
    glyph: 'calendar-28',
    gradientStart: '#ef4444',
    gradientEnd: '#7f1d1d',
    glowColor: 'rgba(239, 68, 68, 0.58)',
    borderGlow: 'rgba(252, 165, 165, 0.45)',
    iosScheme: 'calshow://',
    summary: 'Saturday 28 · Horizon Drift Cup Finals',
    category: 'Schedule',
  },
  {
    id: 'notes',
    name: 'Notes',
    label: 'Notes',
    placement: 'grid',
    row: 3,
    glyph: 'notes-lines',
    gradientStart: '#facc15',
    gradientEnd: '#854d0e',
    glowColor: 'rgba(250, 204, 21, 0.52)',
    borderGlow: 'rgba(253, 224, 71, 0.45)',
    iosScheme: 'mobilenotes://',
    summary: '030X Blueprints, Loadouts & Quick Memos',
    category: 'Productivity',
  },
  {
    id: 'tools',
    name: 'Tools',
    label: 'Tools',
    placement: 'grid',
    row: 3,
    glyph: 'grid-dots',
    gradientStart: '#78512d',
    gradientEnd: '#2e1d10',
    glowColor: 'rgba(180, 120, 65, 0.48)',
    borderGlow: 'rgba(217, 173, 124, 0.4)',
    iosScheme: 'calc://',
    summary: 'Matrix Keypad, Unit Solver & Field Tools',
    category: 'Utilities',
  },
  {
    id: 'audio',
    name: 'Audio',
    label: 'Audio',
    placement: 'grid',
    row: 3,
    glyph: 'waveform',
    gradientStart: '#dc2626',
    gradientEnd: '#4c0519',
    glowColor: 'rgba(220, 38, 38, 0.58)',
    borderGlow: 'rgba(252, 165, 165, 0.42)',
    iosScheme: 'voicememos://',
    summary: 'Studio Synth Stem & Voice Memo Recorder',
    category: 'Audio',
  },
];

export const DOCK_APPS: NeonAppDef[] = [
  {
    id: 'dock-phone',
    name: 'Phone',
    label: 'Phone',
    placement: 'dock',
    glyph: 'phone',
    gradientStart: '#2563eb',
    gradientEnd: '#0c2461',
    glowColor: 'rgba(37, 99, 235, 0.6)',
    borderGlow: 'rgba(147, 197, 253, 0.45)',
    iosScheme: 'tel://',
    summary: 'Direct Voice Link & Speed Dial Keypad',
    category: 'Comms',
  },
  {
    id: 'dock-messages',
    name: 'Messages',
    label: 'Messages',
    placement: 'dock',
    glyph: 'bubble-lines',
    gradientStart: '#fb923c',
    gradientEnd: '#9a3412',
    glowColor: 'rgba(251, 146, 60, 0.58)',
    borderGlow: 'rgba(253, 186, 116, 0.48)',
    iosScheme: 'sms://',
    summary: 'Priority SMS Threads & Squad Alerts',
    category: 'Comms',
  },
  {
    id: 'dock-browser',
    name: 'Horizon Web',
    label: 'Browser',
    placement: 'dock',
    glyph: 'vortex',
    gradientStart: '#9333ea',
    gradientEnd: '#3b0764',
    glowColor: 'rgba(147, 51, 234, 0.6)',
    borderGlow: 'rgba(216, 180, 254, 0.48)',
    iosScheme: 'https://',
    summary: 'Vortex Spatial Browser & Bookmarks',
    category: 'Browser',
  },
  {
    id: 'dock-settings',
    name: 'Settings',
    label: 'Settings',
    placement: 'dock',
    glyph: 'gear',
    gradientStart: '#475569',
    gradientEnd: '#1e293b',
    glowColor: 'rgba(148, 163, 184, 0.4)',
    borderGlow: 'rgba(203, 213, 225, 0.35)',
    iosScheme: 'prefs://',
    summary: 'Neon Horizon OS Preferences & iPhone Setup',
    category: 'System',
  },
];

export const ALL_APPS: NeonAppDef[] = [...GRID_APPS, ...DOCK_APPS];
