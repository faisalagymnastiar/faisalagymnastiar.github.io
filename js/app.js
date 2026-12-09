/* ==========================================================================
   Public Portfolio Runtime (ES Module)
   Lazy-loads ./studio.js ONLY when ?admin=1 is present in the URL.
   ========================================================================== */

export const STORAGE_KEY = 'ios26_bento_privacy_config_v1';
export const VISITOR_PREFS_KEY = 'ios26_visitor_prefs_v1';

export const THEME_PRESETS = {
  bloom: {
    label: 'Bloom',
    accent: '#007aff',
    bgBase: '#f3f5fb',
    bgGrad1: '#dbeafe',
    bgGrad2: '#fce7f3',
    bgGrad3: '#e0e7ff'
  },
  rose: {
    label: 'Rose Sunset',
    accent: '#e11d48',
    bgBase: '#fdf4f6',
    bgGrad1: '#ffe4e6',
    bgGrad2: '#ffedd5',
    bgGrad3: '#fae8ff'
  },
  mint: {
    label: 'Mint',
    accent: '#059669',
    bgBase: '#f2fbf8',
    bgGrad1: '#d1fae5',
    bgGrad2: '#e0f2fe',
    bgGrad3: '#fef3c7'
  },
  lavender: {
    label: 'Lavender',
    accent: '#7c3aed',
    bgBase: '#f6f4fc',
    bgGrad1: '#ede9fe',
    bgGrad2: '#fae8ff',
    bgGrad3: '#e0e7ff'
  },
  peach: {
    label: 'Peach',
    accent: '#ea580c',
    bgBase: '#fdf6f2',
    bgGrad1: '#ffedd5',
    bgGrad2: '#fce7f3',
    bgGrad3: '#fef9c3'
  }
};

export const SOCIAL_PLATFORMS = {
  instagram: {
    name: 'Instagram',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>'
  },
  tiktok: {
    name: 'TikTok',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.23 8.23 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.22z"/></svg>'
  },
  linkedin: {
    name: 'LinkedIn',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>'
  },
  facebook: {
    name: 'Facebook',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/></svg>'
  },
  youtube: {
    name: 'YouTube',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.19C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3L10 15z"/></svg>'
  },
  x: {
    name: 'X',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
  },
  github: {
    name: 'GitHub',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>'
  },
  threads: {
    name: 'Threads',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 0-3 5.74"/><path d="M12 8.5c2 0 3.5 1.2 3.5 3.3 0 2-1.3 3.2-3 3.2-1.4 0-2.5-.9-2.5-2.1 0-1.2 1-2.1 2.3-2.1.9 0 1.7.4 2.2 1"/></svg>'
  },
  website: {
    name: 'Website',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  }
};

export const SVG_ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>'
};

const I18N = {
  id: {
    contact: 'Kontak',
    linkedin: 'LinkedIn',
    all: 'Semua',
    cards: 'Kartu',
    tapHint: 'Ketuk kartu untuk detail • Geser kiri/kanan',
    darkBtn: '🌙 Gelap',
    lightBtn: '☀️ Terang',
    lowMotionBtn: '🫧 Ringan',
    resetBtn: '↺ Reset',
    emptySearch: 'Tidak ada kartu yang cocok dengan pencarian Anda.'
  },
  en: {
    contact: 'Contact',
    linkedin: 'LinkedIn',
    all: 'All',
    cards: 'Cards',
    tapHint: 'Tap a card for details • Swipe left/right',
    darkBtn: '🌙 Dark',
    lightBtn: '☀️ Light',
    lowMotionBtn: '🫧 Low Motion',
    resetBtn: '↺ Reset',
    emptySearch: 'No cards match your current search.'
  }
};

export const DEFAULT_CONFIG = {
  lang: 'id',
  activeTab: 'all',
  publicMode: true,
  updatedAt: 0,
  profile: {
    name: 'Faisal',
    initials: 'FA',
    role: 'Professional Portfolio & Collaboration Hub',
    bioId: 'Strategic Leadership • Economic Research • Data Analytics & Public Speaking',
    bioEn: 'Strategic Leadership • Economic Research • Data Analytics & Public Speaking',
    statusText: 'Open for Collaboration',
    linkedinUrl: 'https://linkedin.com',
    avatarDataUrl: ''
  },
  privacy: {
    showEmail: false,
    email: '',
    showPhone: false,
    phone: '',
    showVcf: false,
    recruiterPin: '1234',
    secretNote: 'Terima kasih telah memverifikasi akses. Silakan ajukan jadwal diskusi atau unduh ringkasan CV melalui saluran kolaborasi resmi.',
    allowAvatarTapAdmin: false,
    adminPin: '',
    adminPinHash: '',
    adminPinLen: 0
  },
  layout: {
    headerStyle: 'side',
    avatarShape: 'circle',
    dockPosition: 'bottom',
    showIsland: true,
    showSearch: true
  },
  appearance: {
    preset: 'bloom',
    mode: 'light',
    accent: '#007aff',
    bgBase: '#f3f5fb',
    bgGrad1: '#dbeafe',
    bgGrad2: '#fce7f3',
    bgGrad3: '#e0e7ff',
    blur: 24,
    radius: 26,
    fontFamily: 'sf',
    useAppleEmoji: true,
    reducedMotion: false,
    wallpaperDataUrl: ''
  },
  sheetsCsvUrl: '',
  tabs: [
    { id: 'all', label: 'Semua', icon: '✨' },
    { id: 'portofolio', label: 'Portofolio', icon: '💼' },
    { id: 'keahlian', label: 'Keahlian', icon: '⚡' },
    { id: 'kolaborasi', label: 'Kolaborasi', icon: '🤝' }
  ],
  cards: [
    {
      id: 'c-announce',
      type: 'countdown',
      size: '2x1',
      skin: 'glass',
      emoji: '📣',
      svgIcon: '',
      logoUrl: '',
      photoUrl: '',
      badge: 'OPEN',
      title: 'Ketersediaan Sesi Speaker & Kolaborasi',
      sub: 'Terbuka untuk undangan seminar, riset kebijakan, dan proyek strategis.',
      url: '',
      tabs: ['kolaborasi'],
      align: 'left',
      iconPos: 'top',
      shimmer: true,
      hidden: false,
      extra: '2026-12-31'
    },
    {
      id: 'c-div-1',
      type: 'divider',
      size: 'full',
      skin: 'glass',
      emoji: '✨',
      title: 'Sorotan & Ringkasan',
      tabs: ['portofolio', 'keahlian', 'kolaborasi'],
      hidden: false
    },
    {
      id: 'c-metrics',
      type: 'metrics',
      size: '1x1',
      skin: 'glass',
      emoji: '🏆',
      badge: 'Track Record',
      title: 'Pencapaian & Ringkasan',
      sub: '',
      tabs: ['portofolio'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false,
      metrics: [
        { val: '20+', lbl: 'Proyek & Riset' },
        { val: '15+', lbl: 'Sesi Speaker' },
        { val: '3+ Thn', lbl: 'Organisasi' }
      ]
    },
    {
      id: 'c-story',
      type: 'story',
      size: '1x1',
      skin: 'glass',
      emoji: '🎙️',
      badge: 'UNGGULAN',
      title: 'Profil & Topik Pembicara',
      sub: 'Ketuk untuk membaca ringkasan keahlian dan topik diskusi.',
      tabs: ['keahlian', 'kolaborasi'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false,
      extra: 'Fokus utama meliputi analisis ekonomi terapan, perencanaan strategis organisasi, kepemimpinan muda, serta literasi data untuk pengambilan keputusan publik maupun bisnis.'
    },
    {
      id: 'c-timeline',
      type: 'timeline',
      size: '1x2',
      skin: 'glass',
      emoji: '🧭',
      badge: 'Karir',
      title: 'Pengalaman & Linimasa',
      sub: '',
      tabs: ['portofolio'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false,
      extra: '2025 – Sekarang | Lead Economic Researcher | Strategic Policy Initiative\n2024 – 2025 | Strategic Operations Lead | Youth Leadership Forum\n2023 – 2024 | Data & Research Analyst | Applied Economics Lab'
    },
    {
      id: 'c-skills',
      type: 'skills',
      size: '1x1',
      skin: 'glass',
      emoji: '⚡',
      badge: 'Expertise',
      title: 'Fokus & Keahlian',
      sub: '',
      tabs: ['keahlian'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false,
      extra: 'Economic Analysis, Strategic Planning, Data & Econometrics, Public Speaking, Project Management'
    },
    {
      id: 'c-linkedin',
      type: 'link',
      size: '1x1',
      skin: 'glass',
      emoji: '💼',
      svgIcon: 'linkedin',
      badge: 'Utama',
      title: 'LinkedIn',
      sub: 'Jejaring profesional, publikasi & rekam jejak lengkap.',
      url: 'https://linkedin.com',
      tabs: ['portofolio', 'kolaborasi'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false
    },
    {
      id: 'c-pin-vault',
      type: 'pin_vault',
      size: '1x1',
      skin: 'glass',
      emoji: '🔐',
      badge: 'PIN',
      title: 'CV & Kontak Terbatas',
      sub: 'Khusus rekruter & mitra terverifikasi (PIN).',
      tabs: ['kolaborasi'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false
    },
    {
      id: 'c-socials',
      type: 'social_grid',
      size: '1x1',
      skin: 'glass',
      emoji: '🌐',
      svgIcon: '',
      logoUrl: '',
      photoUrl: '',
      badge: 'SOSMED',
      title: 'Sosial Media',
      sub: 'Terhubung langsung di kanal resmi.',
      url: '',
      tabs: ['kolaborasi'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false,
      socials: [
        { id: 'soc-ig', platform: 'instagram', label: '@faisal.agym', url: 'https://instagram.com', enabled: true },
        { id: 'soc-tt', platform: 'tiktok', label: '@faisal.agym', url: 'https://tiktok.com', enabled: true },
        { id: 'soc-li', platform: 'linkedin', label: 'Faisal', url: 'https://linkedin.com', enabled: true },
        { id: 'soc-fb', platform: 'facebook', label: 'Faisal Hub', url: 'https://facebook.com', enabled: true }
      ]
    },
    {
      id: 'c-testimonial',
      type: 'testimonial',
      size: '2x1',
      skin: 'glass',
      emoji: '💬',
      badge: 'Apresiasi',
      title: 'Rekomendasi & Kolaborasi',
      sub: '',
      tabs: ['portofolio', 'kolaborasi'],
      align: 'left',
      iconPos: 'top',
      shimmer: false,
      hidden: false,
      testimonials: [
        {
          quote: '“Mampu menerjemahkan analisis data yang kompleks menjadi strategi yang tajam dan mudah dieksekusi oleh seluruh tim.”',
          author: 'Rekan Kolaborasi Riset'
        },
        {
          quote: '“Pembawaan materi yang terstruktur, komunikatif, dan berdampak tinggi bagi peserta forum.”',
          author: 'Penyelenggara Forum Nasional'
        }
      ]
    }
  ]
};

const params = new URLSearchParams(window.location.search);
const wantsAdmin = params.get('admin') === '1';

const state = {
  config: cloneObj(DEFAULT_CONFIG),
  publishedSnapshot: null,
  visitorPrefs: loadVisitorPrefs(),
  isAdminSession: false,
  selectedCardId: null,
  wantsAdmin,
  toastTimer: null,
  testimonialIndices: {},
  activePinMode: 'recruiter',
  currentPinBuffer: '',
  clockInterval: null,
  pendingSlideDirection: null,
  studioHooks: null
};

export function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function hashPin(pin) {
  const s = 'ios26_salt_' + String(pin || '').trim();
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function loadVisitorPrefs() {
  try {
    const raw = localStorage.getItem(VISITOR_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch (_) {}
  return {};
}

function saveVisitorPrefs() {
  try {
    localStorage.setItem(VISITOR_PREFS_KEY, JSON.stringify(state.visitorPrefs));
  } catch (_) {}
}

export function clearVisitorThemeOverrides() {
  delete state.visitorPrefs.preset;
  delete state.visitorPrefs.mode;
  delete state.visitorPrefs.lowMotion;
  try {
    if (Object.keys(state.visitorPrefs).length === 0) {
      localStorage.removeItem(VISITOR_PREFS_KEY);
    } else {
      saveVisitorPrefs();
    }
  } catch (_) {}
}

function hexToRgba(hex, alpha) {
  const clean = String(hex || '').replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return `rgba(0, 122, 255, ${alpha})`;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function mergeConfig(source) {
  const base = cloneObj(DEFAULT_CONFIG);
  const src = source && typeof source === 'object' ? source : {};
  return {
    ...base,
    ...src,
    profile: { ...base.profile, ...(src.profile || {}) },
    privacy: { ...base.privacy, ...(src.privacy || {}) },
    layout: { ...base.layout, ...(src.layout || {}) },
    appearance: { ...base.appearance, ...(src.appearance || {}) },
    tabs: Array.isArray(src.tabs) && src.tabs.length ? src.tabs : base.tabs,
    cards: Array.isArray(src.cards) ? src.cards : base.cards
  };
}

async function fetchRemoteConfig() {
  try {
    const res = await fetch(`./data/config.json?_t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    if (json && json.profile) return json;
  } catch (_) {}
  return null;
}

async function loadInitialConfig() {
  const remote = await fetchRemoteConfig();
  state.publishedSnapshot = mergeConfig(remote || DEFAULT_CONFIG);

  if (wantsAdmin) {
    let saved = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (_) {}

    if (remote && saved) {
      state.config = mergeConfig((saved.updatedAt || 0) > (remote.updatedAt || 0) ? saved : remote);
    } else {
      state.config = mergeConfig(saved || remote || DEFAULT_CONFIG);
    }
  } else {
    // Public view strictly uses published data/config.json and applies visitor-local prefs on top
    state.config = mergeConfig(remote || DEFAULT_CONFIG);
    state.config.publicMode = true;
    if (state.visitorPrefs.lang === 'id' || state.visitorPrefs.lang === 'en') {
      state.config.lang = state.visitorPrefs.lang;
    }
  }
}

export function saveConfig() {
  if (!wantsAdmin) return;
  state.config.updatedAt = Date.now();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.config));
  } catch (e) {
    console.warn('Storage limit reached:', e);
  }
}

export function upgradeAppleEmojis(rootEl) {
  if (!state.config.appearance.useAppleEmoji || !rootEl) return;
  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, null, false);
  const nodes = [];
  let node;
  const emojiRegex = /(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/gu;
  while ((node = walker.nextNode())) {
    if (node.parentElement && ['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT'].includes(node.parentElement.tagName)) continue;
    if (emojiRegex.test(node.nodeValue)) nodes.push(node);
    emojiRegex.lastIndex = 0;
  }
  nodes.forEach(textNode => {
    const text = textNode.nodeValue;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    text.replace(emojiRegex, (match, _p1, offset) => {
      if (offset > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, offset)));
      }
      const codePoints = Array.from(match)
        .map(ch => ch.codePointAt(0).toString(16))
        .filter(cp => cp !== 'fe0f')
        .join('-');
      const img = document.createElement('img');
      img.className = 'apple-emoji';
      img.alt = match;
      img.draggable = false;
      img.src = `https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/${codePoints}.png`;
      img.onerror = function () {
        this.replaceWith(document.createTextNode(match));
      };
      frag.appendChild(img);
      lastIdx = offset + match.length;
      return match;
    });
    if (lastIdx < text.length) {
      frag.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
    textNode.parentNode.replaceChild(frag, textNode);
  });
}

export function showIslandToast(msg, icon = '✨') {
  const island = document.getElementById('dynamic-island');
  const textEl = document.getElementById('island-text');
  if (!island || !textEl) return;
  clearTimeout(state.toastTimer);
  island.classList.add('toast-active');
  textEl.textContent = `${icon} ${msg}`;
  upgradeAppleEmojis(island);
  state.toastTimer = setTimeout(() => {
    island.classList.remove('toast-active');
    updateLiveClocks();
  }, 2800);
}

function updateLiveClocks() {
  const island = document.getElementById('dynamic-island');
  const textEl = document.getElementById('island-text');
  if (!island || !textEl || island.classList.contains('toast-active')) return;
  const now = new Date();
  const timeStr = now
    .toLocaleTimeString('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit'
    })
    .replace('.', ':');
  textEl.textContent = `${state.config.profile.statusText || 'Open for Collaboration'} • ${timeStr} WIB`;
}

function updateLiveTimers() {
  updateLiveClocks();
  document.querySelectorAll('[data-countdown-target]').forEach(el => {
    const targetStr = el.getAttribute('data-countdown-target');
    const target = new Date(`${targetStr}T09:00:00+07:00`).getTime();
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const dEl = el.querySelector('.cd-d');
    const hEl = el.querySelector('.cd-h');
    const mEl = el.querySelector('.cd-m');
    const sEl = el.querySelector('.cd-s');
    if (dEl) dEl.textContent = String(d);
    if (hEl) hEl.textContent = String(h).padStart(2, '0');
    if (mEl) mEl.textContent = String(m).padStart(2, '0');
    if (sEl) sEl.textContent = String(s).padStart(2, '0');
  });
}

function resolveEffectiveTheme() {
  const a = state.config.appearance;
  const v = !state.isAdminSession ? state.visitorPrefs : {};
  const preset = v.preset || a.preset || 'bloom';
  const mode = v.mode || a.mode || 'light';
  const lowMotion = typeof v.lowMotion === 'boolean' ? v.lowMotion : Boolean(a.reducedMotion);
  return { preset, mode, lowMotion };
}

export function applyTheme(overrides = null) {
  if (overrides && typeof overrides === 'object') {
    Object.assign(state.config.appearance, overrides);
  }
  const a = state.config.appearance;
  const { preset, mode, lowMotion } = resolveEffectiveTheme();
  const root = document.documentElement;
  const safePreset = THEME_PRESETS[preset] ? preset : (preset === 'custom' ? 'custom' : 'bloom');
  const safeMode = mode === 'dark' ? 'dark' : 'light';

  root.setAttribute('data-theme', safePreset === 'custom' ? 'bloom' : safePreset);
  root.setAttribute('data-palette', safePreset);
  root.setAttribute('data-mode', safeMode);

  if (safePreset === 'custom' && a.accent) {
    const accent = a.accent;
    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-secondary', accent);
    root.style.setProperty('--accent-soft', hexToRgba(accent, safeMode === 'dark' ? 0.22 : 0.14));
    root.style.setProperty('--accent-glow', hexToRgba(accent, 0.36));
    if (safeMode !== 'dark') {
      root.style.setProperty('--bg-base', a.bgBase || '#f3f5fb');
      root.style.setProperty('--bg-grad-1', hexToRgba(accent, 0.22));
      root.style.setProperty('--bg-grad-2', a.bgGrad2 || '#fce7f3');
      root.style.setProperty('--bg-grad-3', hexToRgba(accent, 0.14));
    } else {
      root.style.removeProperty('--bg-base');
      root.style.setProperty('--bg-grad-1', hexToRgba(accent, 0.32));
      root.style.removeProperty('--bg-grad-2');
      root.style.setProperty('--bg-grad-3', hexToRgba(accent, 0.2));
    }
  } else {
    root.style.removeProperty('--accent');
    root.style.removeProperty('--accent-secondary');
    root.style.removeProperty('--accent-soft');
    root.style.removeProperty('--accent-glow');
    root.style.removeProperty('--bg-base');
    root.style.removeProperty('--bg-grad-1');
    root.style.removeProperty('--bg-grad-2');
    root.style.removeProperty('--bg-grad-3');
  }

  root.style.setProperty('--glass-blur', `${lowMotion ? Math.min(a.blur || 24, 10) : (a.blur || 24)}px`);
  root.style.setProperty('--card-radius', `${a.radius || 26}px`);

  const fontMap = {
    sf: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif',
    rounded: '"SF Pro Rounded", "Nunito", -apple-system, BlinkMacSystemFont, sans-serif',
    serif: '"New York", "Newsreader", Georgia, serif',
    mono: '"SF Mono", "JetBrains Mono", ui-monospace, monospace'
  };
  root.style.setProperty('--font-body', fontMap[a.fontFamily] || fontMap.sf);
  root.style.setProperty('--font-display', fontMap[a.fontFamily] || fontMap.sf);

  document.body.classList.toggle('reduced-motion', Boolean(a.reducedMotion));
  document.body.classList.toggle('low-motion', Boolean(lowMotion));

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    const computedBg = getComputedStyle(root).getPropertyValue('--bg-base').trim();
    themeColorMeta.setAttribute('content', computedBg || (safeMode === 'dark' ? '#0b1120' : '#f3f5fb'));
  }

  const aurora = document.getElementById('aurora-canvas');
  if (aurora) {
    aurora.style.backgroundImage = a.wallpaperDataUrl ? `url("${a.wallpaperDataUrl}")` : '';
  }

  syncPublicThemeControls(safePreset, safeMode, lowMotion);
}

export function applyAppearance() {
  applyTheme();
}

function syncPublicThemeControls(preset, mode, lowMotion) {
  const dict = I18N[state.config.lang] || I18N.id;
  document.querySelectorAll('#public-palette-pills .palette-pill').forEach(btn => {
    const p = btn.getAttribute('data-palette');
    btn.classList.toggle('active', p === preset);
    btn.setAttribute('aria-pressed', String(p === preset));
  });

  const modeBtn = document.getElementById('mode-toggle-btn');
  if (modeBtn) {
    const isDark = mode === 'dark';
    modeBtn.textContent = isDark ? dict.lightBtn : dict.darkBtn;
    modeBtn.classList.toggle('active', isDark);
    modeBtn.setAttribute('aria-pressed', String(isDark));
  }

  const lowBtn = document.getElementById('low-motion-btn');
  if (lowBtn) {
    lowBtn.textContent = dict.lowMotionBtn;
    lowBtn.classList.toggle('active', Boolean(lowMotion));
    lowBtn.setAttribute('aria-pressed', String(Boolean(lowMotion)));
  }

  const resetBtn = document.getElementById('theme-reset-btn');
  if (resetBtn) {
    resetBtn.textContent = dict.resetBtn;
  }

  upgradeAppleEmojis(document.getElementById('public-theme-bar'));
}

export function applyLayout() {
  const l = state.config.layout;
  const islandWrap = document.getElementById('island-wrap');
  if (islandWrap) {
    islandWrap.style.display = l.showIsland !== false ? 'flex' : 'none';
  }

  const pCard = document.getElementById('profile-card');
  if (pCard) {
    pCard.classList.remove('layout-side', 'layout-centered', 'layout-hero');
    pCard.classList.add(`layout-${l.headerStyle || 'side'}`);
  }

  const avatarBox = document.getElementById('avatar-box');
  if (avatarBox) {
    avatarBox.classList.remove('shape-circle', 'shape-squircle', 'shape-banner');
    avatarBox.classList.add(`shape-${l.avatarShape || 'circle'}`);
    // Public view: 5x tap shortcut is completely disabled & non-clickable
    avatarBox.classList.toggle('clickable', Boolean(state.isAdminSession));
  }

  const dock = document.getElementById('dock-container');
  const inlineSlot = document.getElementById('inline-dock-slot');
  const appShell = document.getElementById('app-shell');
  if (dock && inlineSlot && appShell) {
    dock.classList.remove('pos-top', 'pos-inline');
    appShell.classList.remove('dock-top-pad');
    if (l.dockPosition === 'inline') {
      dock.classList.add('pos-inline');
      inlineSlot.appendChild(dock);
    } else {
      document.body.appendChild(dock);
      if (l.dockPosition === 'top') {
        dock.classList.add('pos-top');
        appShell.classList.add('dock-top-pad');
      }
    }
    requestAnimationFrame(updateDockIndicator);
  }

  const searchWrap = document.getElementById('search-wrap');
  if (searchWrap) {
    searchWrap.classList.toggle('visible', Boolean(l.showSearch));
  }
}

export function renderProfile() {
  const p = state.config.profile;
  const priv = state.config.privacy;
  const dict = I18N[state.config.lang] || I18N.id;

  document.getElementById('profile-name').textContent = p.name || 'Faisal';
  document.getElementById('profile-role').textContent = p.role || '';
  document.getElementById('profile-bio').textContent = state.config.lang === 'en' ? (p.bioEn || p.bioId) : (p.bioId || p.bioEn);
  document.getElementById('cta-contact-lbl').textContent = dict.contact;
  document.getElementById('cta-linkedin-lbl').textContent = dict.linkedin;
  document.getElementById('cta-linkedin').href = p.linkedinUrl || 'https://linkedin.com';
  document.getElementById('lang-toggle-btn').textContent = (state.config.lang || 'id').toUpperCase();

  const avatarBox = document.getElementById('avatar-box');
  if (p.avatarDataUrl) {
    avatarBox.innerHTML = `<img src="${escapeHtml(p.avatarDataUrl)}" alt="${escapeHtml(p.name)}" />`;
  } else {
    avatarBox.textContent = p.initials || 'FA';
  }

  document.getElementById('cta-vcf-btn').style.display = priv.showVcf ? 'inline-flex' : 'none';
  document.getElementById('island-vcf-btn').style.display = priv.showVcf ? 'inline-flex' : 'none';
  document.getElementById('island-email-btn').style.display = priv.showEmail && priv.email ? 'inline-flex' : 'none';

  document.title = `${p.name} — ${p.role}`;
  updateLiveClocks();
  upgradeAppleEmojis(document.getElementById('profile-card'));
  upgradeAppleEmojis(document.getElementById('dynamic-island'));
}

export function renderDockTabs() {
  const dock = document.getElementById('floating-dock');
  if (!dock) return;

  const tabsHtml = state.config.tabs
    .map(t => {
      const active = state.config.activeTab === t.id ? 'active' : '';
      return `<button type="button" class="dock-tab ${active}" data-tab-id="${escapeHtml(t.id)}">${escapeHtml(t.icon || '✨')} ${escapeHtml(t.label)}</button>`;
    })
    .join('');

  const searchBtn = `<button type="button" id="dock-search-btn" class="dock-search-btn" title="Cari" aria-label="Cari">🔍</button>`;
  dock.innerHTML = `<span class="dock-indicator" aria-hidden="true"></span>${tabsHtml}${searchBtn}`;

  upgradeAppleEmojis(dock);
  dock.querySelectorAll('img.apple-emoji').forEach(img => {
    img.addEventListener('load', () => requestAnimationFrame(updateDockIndicator), { once: true });
  });
  requestAnimationFrame(updateDockIndicator);
  setTimeout(updateDockIndicator, 150);
}

function updateDockIndicator() {
  const dock = document.getElementById('floating-dock');
  if (!dock) return;
  const indicator = dock.querySelector('.dock-indicator');
  const activeBtn = dock.querySelector('.dock-tab.active');
  if (!indicator || !activeBtn) return;

  const left = activeBtn.offsetLeft;
  const width = activeBtn.offsetWidth;
  if (width > 0) {
    indicator.style.width = `${width}px`;
    indicator.style.transform = `translate3d(${left}px, 0, 0)`;
    indicator.classList.add('ready');
  }
}

export function selectDockTab(tabId, explicitDir = null) {
  const tabs = state.config.tabs;
  const prevIdx = tabs.findIndex(t => t.id === state.config.activeTab);
  const nextIdx = tabs.findIndex(t => t.id === tabId);
  if (nextIdx === -1) return;

  if (tabId === state.config.activeTab) {
    updateDockIndicator();
    return;
  }

  let dir = explicitDir;
  if (!dir && prevIdx !== -1 && nextIdx !== -1) {
    dir = nextIdx > prevIdx ? 'right' : 'left';
  }
  state.pendingSlideDirection = dir;
  state.config.activeTab = tabId;

  const dock = document.getElementById('floating-dock');
  if (dock) {
    dock.querySelectorAll('.dock-tab').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-tab-id') === tabId);
    });
    const activeBtn = dock.querySelector('.dock-tab.active');
    if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
      activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    requestAnimationFrame(updateDockIndicator);
  }

  renderBentoGrid();
}

function toggleSearchFocus() {
  const wrap = document.getElementById('search-wrap');
  const input = document.getElementById('search-input');
  if (!wrap || !input) return;
  if (!wrap.classList.contains('visible')) {
    wrap.classList.add('visible');
  }
  input.removeAttribute('readonly');
  input.focus();
}

function renderCardIconHtml(card) {
  if (card.logoUrl) {
    return `<img class="custom-logo" src="${escapeHtml(card.logoUrl)}" alt="" />`;
  }
  if (card.svgIcon && SVG_ICONS[card.svgIcon]) {
    return SVG_ICONS[card.svgIcon];
  }
  return escapeHtml(card.emoji || '✨');
}

function normalizeEmbedUrl(raw) {
  if (!raw) return '';
  const u = raw.trim();
  const ytMatch = u.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  return u;
}

function isSafeHttpUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch (_) {
    return false;
  }
}

export function renderBentoGrid() {
  const grid = document.getElementById('bento-grid');
  if (!grid) return;

  // Trigger directional slide animation when switching category tabs
  grid.classList.remove('slide-from-right', 'slide-from-left');
  if (state.pendingSlideDirection) {
    void grid.offsetWidth;
    grid.classList.add(state.pendingSlideDirection === 'right' ? 'slide-from-right' : 'slide-from-left');
    state.pendingSlideDirection = null;
  }

  const q = (document.getElementById('search-input')?.value || '').trim().toLowerCase();
  const activeTab = state.config.activeTab || 'all';
  const dict = I18N[state.config.lang] || I18N.id;

  const visibleCards = state.config.cards.filter(card => {
    if (card.hidden && !state.isAdminSession) return false;
    if (activeTab !== 'all') {
      const cardTabs = Array.isArray(card.tabs) ? card.tabs : [];
      if (!cardTabs.includes(activeTab)) return false;
    }
    if (q) {
      const hay = `${card.title || ''} ${card.sub || ''} ${card.extra || ''} ${card.badge || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (visibleCards.length === 0) {
    grid.innerHTML = `<div class="bento-empty-state liquid-glass">${escapeHtml(dict.emptySearch)}</div>`;
  } else {
    const singleColItems = visibleCards.filter(c => c.type !== 'divider' && c.size !== '2x1' && c.size !== '2x2' && c.size !== 'full');
    const totalSingleColCells = singleColItems.reduce((sum, c) => sum + (c.size === '1x2' ? 2 : 1), 0);
    const lastSingleCol = singleColItems[singleColItems.length - 1];
    const autoExpandLastId = totalSingleColCells % 2 === 1 && lastSingleCol && lastSingleCol.size !== '1x2' ? lastSingleCol.id : null;

    let stagger = 0;
    grid.innerHTML = visibleCards
      .map(card => {
        const quickControls =
          state.isAdminSession && state.studioHooks
            ? `
          <div class="card-quick-controls" data-quick-controls="1">
            <span class="card-drag-handle" title="Seret untuk ubah urutan" aria-hidden="true">⋮⋮</span>
            <button type="button" class="qc-btn" data-qc="size" data-card-id="${escapeHtml(card.id)}" title="Ubah Ukuran">${escapeHtml(card.size || '1x1')}</button>
            <button type="button" class="qc-btn" data-qc="hide" data-card-id="${escapeHtml(card.id)}" title="Draft/Sembunyikan">${card.hidden ? '👁️' : '🙈'}</button>
            <button type="button" class="qc-btn danger" data-qc="del" data-card-id="${escapeHtml(card.id)}" title="Hapus">✕</button>
          </div>
        `
            : '';

        const selectedClass = state.isAdminSession && state.selectedCardId === card.id ? 'inspector-selected' : '';

        if (card.type === 'divider') {
          return `
            <div class="bento-divider ${selectedClass}" style="--stagger:${stagger++}" data-card-id="${escapeHtml(card.id)}" draggable="${state.isAdminSession}">
              ${quickControls}
              <span>${escapeHtml(card.emoji || '✨')} ${escapeHtml(card.title || 'Seksi')}</span>
              <span class="bento-divider-line"></span>
            </div>
          `;
        }

        const effectiveSize = card.id === autoExpandLastId && (card.size === '1x1' || !card.size) ? '2x1' : card.size || '1x1';
        const skinClass = `skin-${card.skin || 'glass'}`;
        const shimmerClass = card.shimmer ? 'has-shimmer' : '';
        const draftClass = card.hidden ? 'is-draft' : '';
        const photoStyle = card.skin === 'photo' && card.photoUrl ? `background-image:url('${escapeHtml(card.photoUrl)}');` : '';
        const iconHtml = renderCardIconHtml(card);

        const badgeHtml = card.badge ? `<span class="card-badge">${escapeHtml(card.badge)}</span>` : '';
        const watermarkHtml = card.iconPos === 'watermark' ? `<div class="card-watermark-icon">${iconHtml}</div>` : '';

        let headerBlock = '';
        if (card.iconPos === 'side') {
          headerBlock = `
            <div class="card-top">
              <div class="card-side-layout">
                <div class="card-icon-squircle">${iconHtml}</div>
                <div>
                  <h3 class="card-title">${escapeHtml(card.title)}</h3>
                  ${card.sub ? `<p class="card-sub">${escapeHtml(card.sub)}</p>` : ''}
                </div>
              </div>
              ${badgeHtml}
            </div>
          `;
        } else {
          headerBlock = `
            <div>
              ${
                card.iconPos !== 'watermark'
                  ? `
                <div class="card-top">
                  <div class="card-icon-squircle">${iconHtml}</div>
                  ${badgeHtml}
                </div>
              `
                  : badgeHtml
                    ? `<div class="card-top"><span></span>${badgeHtml}</div>`
                    : ''
              }
              <div class="card-body ${card.align === 'center' ? 'align-center' : ''}">
                <h3 class="card-title">${escapeHtml(card.title)}</h3>
                ${card.sub ? `<p class="card-sub">${escapeHtml(card.sub)}</p>` : ''}
              </div>
            </div>
          `;
        }

        let widgetHtml = '';
        if (card.type === 'metrics') {
          const items = Array.isArray(card.metrics)
            ? card.metrics
            : [
                { val: '20+', lbl: 'Proyek' },
                { val: '15+', lbl: 'Speaker' },
                { val: '3+ Thn', lbl: 'Pengalaman' }
              ];
          widgetHtml = `<div class="metrics-row">${items
            .map(
              m => `
            <div class="metric-box">
              <div class="metric-val">${escapeHtml(m.val)}</div>
              <div class="metric-lbl">${escapeHtml(m.lbl)}</div>
            </div>
          `
            )
            .join('')}</div>`;
        } else if (card.type === 'skills') {
          const tags = (card.extra || 'Leadership, Research, Analytics')
            .split(',')
            .map(s => s.trim())
            .filter(Boolean);
          widgetHtml = `<div class="skills-wrap">${tags.map(t => `<span class="skill-pill">${escapeHtml(t)}</span>`).join('')}</div>`;
        } else if (card.type === 'timeline') {
          const rows = (card.extra || '')
            .split('\n')
            .map(r => r.trim())
            .filter(Boolean);
          widgetHtml = `<div class="timeline-list">${rows
            .map(r => {
              const parts = r.split('|').map(x => x.trim());
              return `
              <div class="timeline-item">
                <div class="tl-year">${escapeHtml(parts[0] || '')}</div>
                <div class="tl-role">${escapeHtml(parts[1] || r)}</div>
                ${parts[2] ? `<div class="tl-org">${escapeHtml(parts[2])}</div>` : ''}
              </div>
            `;
            })
            .join('')}</div>`;
        } else if (card.type === 'countdown') {
          const targetDate = (card.extra || '2026-12-31').trim();
          widgetHtml = `
            <div class="countdown-grid" data-countdown-target="${escapeHtml(targetDate)}">
              <div class="cd-boxes">
                <div class="cd-unit"><div class="cd-num cd-d">--</div><div class="cd-lbl">HARI</div></div>
                <div class="cd-unit"><div class="cd-num cd-h">--</div><div class="cd-lbl">JAM</div></div>
                <div class="cd-unit"><div class="cd-num cd-m">--</div><div class="cd-lbl">MNT</div></div>
                <div class="cd-unit"><div class="cd-num cd-s">--</div><div class="cd-lbl">DTK</div></div>
              </div>
              <button type="button" class="ios-btn primary" data-open-contact="1">Ajukan Undangan →</button>
            </div>
          `;
        } else if (card.type === 'testimonial') {
          const list =
            Array.isArray(card.testimonials) && card.testimonials.length
              ? card.testimonials
              : [{ quote: '“Kolaborasi yang sangat profesional dan berdampak.”', author: 'Mitra Strategis' }];
          const idx = (state.testimonialIndices[card.id] || 0) % list.length;
          const cur = list[idx];
          widgetHtml = `
            <div class="testimonial-box" data-stop-card="1">
              <div class="testi-quote">${escapeHtml(cur.quote)}</div>
              <div class="testi-footer">
                <span class="testi-author">— ${escapeHtml(cur.author)}</span>
                <div class="testi-nav">
                  <button type="button" class="testi-btn" data-testi-step="-1" data-card-id="${escapeHtml(card.id)}" aria-label="Testimoni sebelumnya">‹</button>
                  <button type="button" class="testi-btn" data-testi-step="1" data-card-id="${escapeHtml(card.id)}" aria-label="Testimoni berikutnya">›</button>
                </div>
              </div>
            </div>
          `;
        } else if (card.type === 'embed') {
          const embedSrc = normalizeEmbedUrl(card.url);
          widgetHtml = embedSrc
            ? `<div class="embed-frame-wrap" data-stop-card="1"><iframe src="${escapeHtml(embedSrc)}" loading="lazy" allowfullscreen></iframe></div>`
            : `<div class="embed-frame-wrap"><span style="font-size:0.76rem;color:var(--text-muted);">🎬 Tempel URL YouTube / Canva / Google Slides di Editor</span></div>`;
        } else if (card.type === 'social_grid') {
          const items = (Array.isArray(card.socials) ? card.socials : []).filter(
            s => s && s.enabled !== false && isSafeHttpUrl(s.url)
          );
          if (items.length) {
            widgetHtml = `<div class="social-grid-2x2">${items
              .map(s => {
                const key = String(s.platform || 'website').toLowerCase();
                const meta = SOCIAL_PLATFORMS[key] || SOCIAL_PLATFORMS.website;
                return `
                  <a class="social-tile platform-${escapeHtml(key)}"
                     href="${escapeHtml(s.url.trim())}"
                     target="_blank"
                     rel="noopener noreferrer"
                     data-social-tile="1"
                     title="${escapeHtml(meta.name)} • ${escapeHtml(s.label || '')}">
                    <span class="social-tile-icon" aria-hidden="true">${meta.svg}</span>
                    <span class="social-tile-text">
                      <span class="social-tile-name">${escapeHtml(meta.name)}</span>
                      <span class="social-tile-handle">${escapeHtml(s.label || meta.name)}</span>
                    </span>
                    <span class="social-tile-arrow" aria-hidden="true">↗</span>
                  </a>
                `;
              })
              .join('')}</div>`;
          } else {
            widgetHtml = `<div class="social-empty-note">Belum ada tautan sosial media aktif.</div>`;
          }
        }

        return `
          <article class="bento-card span-${escapeHtml(effectiveSize)} ${skinClass} ${shimmerClass} ${draftClass} ${selectedClass}"
                   style="--stagger:${stagger++};${photoStyle}"
                   data-card-id="${escapeHtml(card.id)}"
                   draggable="${state.isAdminSession}">
            ${quickControls}
            ${watermarkHtml}
            ${headerBlock}
            ${widgetHtml}
          </article>
        `;
      })
      .join('');
  }

  const tabObj = state.config.tabs.find(t => t.id === activeTab);
  const countReal = visibleCards.filter(c => c.type !== 'divider').length;
  document.getElementById('grid-count-label').textContent = `${tabObj ? tabObj.label : dict.all} • ${countReal} ${dict.cards}`;
  document.getElementById('grid-hint-label').textContent = dict.tapHint;

  updateLiveTimers();
  upgradeAppleEmojis(grid);
}

function stepTestimonial(cardId, delta) {
  const card = state.config.cards.find(c => c.id === cardId);
  if (!card || !Array.isArray(card.testimonials) || !card.testimonials.length) return;
  const len = card.testimonials.length;
  const cur = state.testimonialIndices[cardId] || 0;
  state.testimonialIndices[cardId] = (cur + delta + len) % len;
  renderBentoGrid();
}

function handleCardClick(cardId) {
  const card = state.config.cards.find(c => c.id === cardId);
  if (!card) return;

  if (card.type === 'pin_vault') {
    openPinModal('recruiter');
    return;
  }
  if (card.type === 'contact_sheet' || card.type === 'countdown') {
    openContactSheet();
    return;
  }
  if (card.type === 'story' || card.type === 'timeline') {
    document.getElementById('detail-modal-title').textContent = `${card.emoji || '✨'} ${card.title}`;
    const bodyHtml =
      card.type === 'timeline'
        ? (card.extra || '')
            .split('\n')
            .filter(Boolean)
            .map(line => {
              const [yr, rl, org] = line.split('|').map(s => s.trim());
              return `<div class="timeline-item" style="margin-bottom:8px;">
                <div class="tl-year">${escapeHtml(yr || '')}</div>
                <div class="tl-role">${escapeHtml(rl || line)}</div>
                <div class="tl-org">${escapeHtml(org || '')}</div>
              </div>`;
            })
            .join('')
        : `<p style="white-space:pre-line;margin:0;">${escapeHtml(card.extra || card.sub || '')}</p>`;
    document.getElementById('detail-modal-body').innerHTML = bodyHtml;
    openModal('detail-modal');
    upgradeAppleEmojis(document.getElementById('detail-modal'));
    return;
  }
  if (card.url) {
    window.open(card.url, '_blank', 'noopener,noreferrer');
  } else {
    showIslandToast(card.title, card.emoji || '✨');
  }
}

export function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('open');
}

export function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
}

function buildIosKeypad() {
  const pad = document.getElementById('ios-keypad');
  if (!pad) return;
  const keys = [
    ['1', ''],
    ['2', 'ABC'],
    ['3', 'DEF'],
    ['4', 'GHI'],
    ['5', 'JKL'],
    ['6', 'MNO'],
    ['7', 'PQRS'],
    ['8', 'TUV'],
    ['9', 'WXYZ'],
    ['C', 'CLEAR'],
    ['0', ''],
    ['⌫', 'DEL']
  ];
  pad.innerHTML = keys
    .map(
      ([num, sub]) => `
    <button type="button" class="key-btn" data-pin-key="${num}">
      <span class="key-num">${num}</span>
      <span class="key-sub">${sub}</span>
    </button>
  `
    )
    .join('');
}

export function getExpectedPinLength(mode) {
  if (mode === 'admin') {
    if (state.config.privacy.adminPin && state.config.privacy.adminPin.trim().length >= 4) {
      return state.config.privacy.adminPin.trim().length;
    }
    return state.config.privacy.adminPinLen || 4;
  }
  return (state.config.privacy.recruiterPin || '1234').length;
}

export function openPinModal(mode = 'recruiter') {
  state.activePinMode = mode;
  state.currentPinBuffer = '';
  const len = getExpectedPinLength(mode);
  document.getElementById('pin-modal-title').textContent = mode === 'admin' ? '🛡️ PIN Admin Studio' : '🔐 Akses Terbatas PIN';
  document.getElementById('pin-modal-desc').textContent =
    mode === 'admin' ? 'Masukkan PIN pemilik untuk membuka Studio Editor.' : 'Masukkan kode PIN dari pemilik profil.';
  const dotsWrap = document.getElementById('pin-dots');
  dotsWrap.innerHTML = Array.from({ length: len })
    .map(() => '<span class="pin-dot"></span>')
    .join('');
  openModal('pin-modal');
}

function pressPinKey(key) {
  const expectedLen = getExpectedPinLength(state.activePinMode);
  if (key === 'C') {
    state.currentPinBuffer = '';
  } else if (key === '⌫') {
    state.currentPinBuffer = state.currentPinBuffer.slice(0, -1);
  } else if (state.currentPinBuffer.length < expectedLen) {
    state.currentPinBuffer += key;
  }

  document.querySelectorAll('#pin-dots .pin-dot').forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < state.currentPinBuffer.length);
  });

  if (state.currentPinBuffer.length === expectedLen) {
    let isValid = false;
    if (state.activePinMode === 'admin') {
      if (state.config.privacy.adminPinHash) {
        isValid = hashPin(state.currentPinBuffer) === state.config.privacy.adminPinHash;
      } else {
        isValid = state.currentPinBuffer === (state.config.privacy.adminPin || '').trim();
      }
    } else {
      isValid = state.currentPinBuffer === (state.config.privacy.recruiterPin || '1234');
    }

    if (isValid) {
      closeModal('pin-modal');
      if (state.activePinMode === 'admin' && state.studioHooks) {
        state.studioHooks.activateAdminSession();
      } else {
        document.getElementById('detail-modal-title').textContent = '🔓 Akses Terbatas Terbuka';
        document.getElementById('detail-modal-body').innerHTML = `
          <p style="margin-top:0;">${escapeHtml(state.config.privacy.secretNote || '')}</p>
          ${state.config.privacy.email ? `<p><strong>Email:</strong> ${escapeHtml(state.config.privacy.email)}</p>` : ''}
          ${state.config.privacy.phone ? `<p><strong>Kontak:</strong> ${escapeHtml(state.config.privacy.phone)}</p>` : ''}
          <button type="button" class="ios-btn primary" id="vault-open-contact-btn">💬 Kirim Pesan Sekarang</button>
        `;
        openModal('detail-modal');
      }
    } else {
      showIslandToast('PIN tidak cocok', '⚠️');
      state.currentPinBuffer = '';
      document.querySelectorAll('#pin-dots .pin-dot').forEach(dot => dot.classList.remove('filled'));
    }
  }
}

export function openContactSheet() {
  const priv = state.config.privacy;
  const box = document.getElementById('public-direct-contacts');
  let btns = `<a class="ios-btn" href="${escapeHtml(state.config.profile.linkedinUrl || 'https://linkedin.com')}" target="_blank" rel="noopener noreferrer">💼 LinkedIn</a>`;
  if (priv.showEmail && priv.email) {
    btns += `<a class="ios-btn" href="mailto:${escapeHtml(priv.email)}">✉️ ${escapeHtml(priv.email)}</a>`;
  }
  if (priv.showPhone && priv.phone) {
    const cleanNum = priv.phone.replace(/[^0-9]/g, '');
    btns += `<a class="ios-btn" href="https://wa.me/${cleanNum}" target="_blank" rel="noopener noreferrer">📱 WhatsApp</a>`;
  }
  if (priv.showVcf) {
    btns += `<button type="button" class="ios-btn" id="contact-vcf-btn">📇 Simpan .vcf</button>`;
  }
  box.innerHTML = btns;
  openModal('contact-modal');
  upgradeAppleEmojis(document.getElementById('contact-modal'));
}

function submitProfessionalMessage() {
  const sender = document.getElementById('msg-sender').value.trim() || 'Mitra Profesional';
  const topic = document.getElementById('msg-topic').value;
  const body = document.getElementById('msg-body').value.trim();
  if (!body) {
    showIslandToast('Tuliskan isi pesan terlebih dahulu', '⚠️');
    return;
  }
  const formatted = `Halo ${state.config.profile.name},\n\nSaya ${sender} ingin berdiskusi terkait: ${topic}.\n\n${body}`;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(formatted).catch(() => {});
  }
  closeModal('contact-modal');
  showIslandToast('Format pesan disalin ke clipboard!', '✅');
}

function downloadVCard() {
  if (!state.config.privacy.showVcf) return;
  const p = state.config.profile;
  const priv = state.config.privacy;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${p.name}`,
    `TITLE:${p.role}`,
    p.linkedinUrl ? `URL:${p.linkedinUrl}` : '',
    priv.showEmail && priv.email ? `EMAIL;TYPE=INTERNET:${priv.email}` : '',
    priv.showPhone && priv.phone ? `TEL;TYPE=CELL:${priv.phone}` : '',
    'END:VCARD'
  ]
    .filter(Boolean)
    .join('\r\n');
  const blob = new Blob([lines], { type: 'text/vcard;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(p.name || 'contact').toLowerCase().replace(/\s+/g, '-')}.vcf`;
  a.click();
  showIslandToast('Kartu kontak .vcf diunduh', '📇');
}

function toggleLanguage() {
  state.config.lang = state.config.lang === 'id' ? 'en' : 'id';
  if (state.isAdminSession) {
    saveConfig();
  } else {
    state.visitorPrefs.lang = state.config.lang;
    saveVisitorPrefs();
  }
  renderProfile();
  applyAppearance();
  renderBentoGrid();
}

function setPublicPalette(presetKey) {
  const p = THEME_PRESETS[presetKey];
  if (!p) return;
  if (state.isAdminSession) {
    clearVisitorThemeOverrides();
    Object.assign(state.config.appearance, {
      preset: presetKey,
      accent: p.accent,
      bgBase: p.bgBase,
      bgGrad1: p.bgGrad1,
      bgGrad2: p.bgGrad2,
      bgGrad3: p.bgGrad3
    });
    saveConfig();
    applyTheme();
    state.studioHooks?.syncAppearanceUI?.();
  } else {
    state.visitorPrefs.preset = presetKey;
    saveVisitorPrefs();
    applyTheme();
  }
  showIslandToast(`Palet ${p.label}`, '🎨');
}

function togglePublicColorMode() {
  const { mode } = resolveEffectiveTheme();
  const nextMode = mode === 'dark' ? 'light' : 'dark';
  if (state.isAdminSession) {
    clearVisitorThemeOverrides();
    state.config.appearance.mode = nextMode;
    saveConfig();
    applyTheme();
    state.studioHooks?.syncAppearanceUI?.();
  } else {
    state.visitorPrefs.mode = nextMode;
    saveVisitorPrefs();
    applyTheme();
  }
  showIslandToast(nextMode === 'dark' ? 'Mode Gelap Liquid Glass' : 'Mode Terang Liquid Glass', nextMode === 'dark' ? '🌙' : '☀️');
}

function togglePublicLowMotion() {
  const { lowMotion } = resolveEffectiveTheme();
  const nextLow = !lowMotion;
  if (state.isAdminSession) {
    clearVisitorThemeOverrides();
    state.config.appearance.reducedMotion = nextLow;
    saveConfig();
    applyTheme();
    state.studioHooks?.syncAppearanceUI?.();
  } else {
    state.visitorPrefs.lowMotion = nextLow;
    saveVisitorPrefs();
    applyTheme();
  }
  showIslandToast(nextLow ? 'Mode Ringan aktif' : 'Animasi penuh aktif', '🫧');
}

function resetPublicThemePrefs() {
  clearVisitorThemeOverrides();
  if (state.isAdminSession) {
    Object.assign(state.config.appearance, cloneObj(DEFAULT_CONFIG.appearance));
    saveConfig();
    state.studioHooks?.syncAppearanceUI?.();
  }
  applyTheme();
  showIslandToast('Tema dikembalikan ke bawaan pemilik', '↺');
}

/* Touch Swipe Navigation on Bento Stage */
function setupTouchSwipe() {
  const stage = document.getElementById('bento-stage');
  if (!stage) return;

  let startX = 0;
  let startY = 0;
  let startTime = 0;
  let ignoreSwipe = false;

  stage.addEventListener(
    'touchstart',
    e => {
      if (e.touches.length !== 1) {
        ignoreSwipe = true;
        return;
      }
      const target = e.target;
      if (target && target.closest('.testimonial-box, .embed-frame-wrap, input, textarea, select')) {
        ignoreSwipe = true;
        return;
      }
      ignoreSwipe = false;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startTime = Date.now();
    },
    { passive: true }
  );

  stage.addEventListener(
    'touchend',
    e => {
      if (ignoreSwipe || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      const dt = Date.now() - startTime;

      if (dt > 700) return;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;

      const tabs = state.config.tabs;
      const curIdx = tabs.findIndex(t => t.id === state.config.activeTab);
      if (curIdx === -1 || tabs.length < 2) return;

      if (dx < 0 && curIdx < tabs.length - 1) {
        selectDockTab(tabs[curIdx + 1].id, 'right');
      } else if (dx > 0 && curIdx > 0) {
        selectDockTab(tabs[curIdx - 1].id, 'left');
      }
    },
    { passive: true }
  );
}

/* Google Sheets Read-Only Live Sync (when configured by owner) */
export function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (ch === '"' && inQuotes && next === '"') {
      cur += '"';
      i++;
    } else if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      row.push(cur);
      cur = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && next === '\n') i++;
      row.push(cur);
      if (row.some(cell => cell.trim() !== '')) rows.push(row);
      row = [];
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur !== '' || row.length) {
    row.push(cur);
    if (row.some(cell => cell.trim() !== '')) rows.push(row);
  }
  return rows;
}

export async function syncFromGoogleSheets(silent = false) {
  const url = (state.config.sheetsCsvUrl || '').trim();
  if (!url) {
    if (!silent) showIslandToast('Masukkan URL CSV Google Sheets dulu', '⚠️');
    return;
  }
  try {
    const res = await fetch(`${url}${url.includes('?') ? '&' : '?'}_t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Gagal memuat CSV');
    const csvText = await res.text();
    const rows = parseCsvRows(csvText);
    if (rows.length < 2) return;
    const headers = rows[0].map(h => h.trim().toLowerCase());
    const syncedCards = rows.slice(1).map((r, idx) => {
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = (r[i] || '').trim();
      });
      return {
        id: `sheet-${idx}-${Date.now()}`,
        type: obj.type || 'link',
        size: obj.size || '1x1',
        skin: obj.skin || 'glass',
        emoji: obj.emoji || '✨',
        badge: obj.badge || '',
        title: obj.title || 'Kartu',
        sub: obj.sub || '',
        url: obj.url || '',
        tabs: (obj.tabs || 'portofolio')
          .split('|')
          .map(s => s.trim().toLowerCase())
          .filter(Boolean),
        align: 'left',
        iconPos: 'top',
        shimmer: false,
        hidden: false,
        extra: obj.extra || ''
      };
    });
    if (syncedCards.length) {
      state.config.cards = syncedCards;
      if (state.isAdminSession) saveConfig();
      renderBentoGrid();
      if (state.isAdminSession && state.studioHooks) state.studioHooks.renderStudioCardsList();
      if (!silent) showIslandToast(`${syncedCards.length} kartu tersinkron dari Sheets!`, '🔄');
    }
  } catch (_) {
    if (!silent) showIslandToast('Gagal sinkron Google Sheets', '⚠️');
  }
}

function setupEventListeners() {
  // Dynamic Island & Profile CTAs
  document.getElementById('lang-toggle-btn')?.addEventListener('click', toggleLanguage);
  document.getElementById('island-email-btn')?.addEventListener('click', openContactSheet);
  document.getElementById('island-vcf-btn')?.addEventListener('click', downloadVCard);
  document.getElementById('cta-contact-btn')?.addEventListener('click', openContactSheet);
  document.getElementById('cta-vcf-btn')?.addEventListener('click', downloadVCard);

  // Public Theme Controls
  document.getElementById('public-palette-pills')?.addEventListener('click', e => {
    const btn = e.target.closest('[data-palette]');
    if (!btn) return;
    setPublicPalette(btn.getAttribute('data-palette'));
  });
  document.getElementById('mode-toggle-btn')?.addEventListener('click', togglePublicColorMode);
  document.getElementById('low-motion-btn')?.addEventListener('click', togglePublicLowMotion);
  document.getElementById('theme-reset-btn')?.addEventListener('click', resetPublicThemePrefs);

  // Anti-Autofill Search Bar
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    const unlockSearch = () => searchInput.removeAttribute('readonly');
    searchInput.addEventListener('pointerdown', unlockSearch);
    searchInput.addEventListener('focus', unlockSearch);
    searchInput.addEventListener('keydown', unlockSearch);
    searchInput.addEventListener('input', () => renderBentoGrid());
  }

  // Floating Dock Delegation
  document.getElementById('floating-dock')?.addEventListener('click', e => {
    const tabBtn = e.target.closest('[data-tab-id]');
    if (tabBtn) {
      selectDockTab(tabBtn.getAttribute('data-tab-id'));
      return;
    }
    if (e.target.closest('#dock-search-btn')) {
      toggleSearchFocus();
    }
  });

  // Keep spring dock indicator synced on resize/scroll
  window.addEventListener('resize', () => requestAnimationFrame(updateDockIndicator));
  document.getElementById('floating-dock')?.addEventListener('scroll', () => requestAnimationFrame(updateDockIndicator), { passive: true });
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => requestAnimationFrame(updateDockIndicator));
    const dock = document.getElementById('floating-dock');
    if (dock) ro.observe(dock);
  }

  // Bento Grid Delegation
  const bentoGrid = document.getElementById('bento-grid');
  if (bentoGrid) {
    bentoGrid.addEventListener('click', e => {
      const qcBtn = e.target.closest('[data-qc]');
      if (qcBtn && state.isAdminSession && state.studioHooks) {
        e.stopPropagation();
        state.studioHooks.handleQuickControl(qcBtn.getAttribute('data-qc'), qcBtn.getAttribute('data-card-id'));
        return;
      }

      const testiBtn = e.target.closest('[data-testi-step]');
      if (testiBtn) {
        e.stopPropagation();
        stepTestimonial(testiBtn.getAttribute('data-card-id'), Number(testiBtn.getAttribute('data-testi-step')));
        return;
      }

      if (e.target.closest('[data-open-contact]')) {
        e.stopPropagation();
        openContactSheet();
        return;
      }

      if (e.target.closest('[data-social-tile]')) {
        e.stopPropagation();
        return;
      }

      if (e.target.closest('[data-stop-card]')) {
        e.stopPropagation();
        return;
      }

      const cardEl = e.target.closest('[data-card-id]');
      if (cardEl) {
        const cid = cardEl.getAttribute('data-card-id');
        if (state.isAdminSession && state.studioHooks?.selectCardFromCanvas) {
          state.studioHooks.selectCardFromCanvas(cid);
          return;
        }
        if (cardEl.classList.contains('bento-card')) {
          handleCardClick(cid);
        }
      }
    });

    // Drag & Drop delegated to studioHooks when admin is active
    bentoGrid.addEventListener('dragstart', e => {
      if (!state.isAdminSession || !state.studioHooks) return;
      const el = e.target.closest('[data-card-id]');
      if (el) state.studioHooks.onCardDragStart(e, el.getAttribute('data-card-id'));
    });
    bentoGrid.addEventListener('dragover', e => {
      if (!state.isAdminSession || !state.studioHooks) return;
      const el = e.target.closest('[data-card-id]');
      if (el) state.studioHooks.onCardDragOver(e, el);
    });
    bentoGrid.addEventListener('dragleave', e => {
      if (!state.isAdminSession || !state.studioHooks) return;
      const el = e.target.closest('[data-card-id]');
      if (el) state.studioHooks.onCardDragLeave(el);
    });
    bentoGrid.addEventListener('drop', e => {
      if (!state.isAdminSession || !state.studioHooks) return;
      const el = e.target.closest('[data-card-id]');
      if (el) state.studioHooks.onCardDrop(e, el, el.getAttribute('data-card-id'));
    });
  }

  // Modal Close & Backdrop Delegation
  document.addEventListener('click', e => {
    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(closeBtn.getAttribute('data-close-modal'));
      return;
    }
    if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
      e.target.classList.remove('open');
      return;
    }
    if (e.target.closest('#vault-open-contact-btn')) {
      closeModal('detail-modal');
      openContactSheet();
      return;
    }
    if (e.target.closest('#contact-vcf-btn')) {
      downloadVCard();
    }
  });

  // PIN Keypad Delegation
  document.getElementById('ios-keypad')?.addEventListener('click', e => {
    const keyBtn = e.target.closest('[data-pin-key]');
    if (keyBtn) pressPinKey(keyBtn.getAttribute('data-pin-key'));
  });

  // Contact Submit
  document.getElementById('submit-msg-btn')?.addEventListener('click', submitProfessionalMessage);

  // Touch Swipe
  setupTouchSwipe();
}

async function initApp() {
  await loadInitialConfig();
  buildIosKeypad();
  setupEventListeners();
  applyAppearance();
  applyLayout();
  renderProfile();
  renderDockTabs();
  renderBentoGrid();
  updateLiveTimers();

  if (state.clockInterval) clearInterval(state.clockInterval);
  state.clockInterval = setInterval(updateLiveTimers, 1000);

  if (state.config.sheetsCsvUrl) {
    syncFromGoogleSheets(true);
  }

  // Lazy-load Studio Builder ONLY when ?admin=1 is explicitly present
  if (wantsAdmin) {
    try {
      const { initStudio } = await import('./studio.js');
      initStudio({
        state,
        DEFAULT_CONFIG,
        THEME_PRESETS,
        SOCIAL_PLATFORMS,
        cloneObj,
        escapeHtml,
        hashPin,
        saveConfig,
        applyTheme,
        applyAppearance,
        clearVisitorThemeOverrides,
        applyLayout,
        renderProfile,
        renderDockTabs,
        renderBentoGrid,
        openModal,
        closeModal,
        openPinModal,
        showIslandToast,
        syncFromGoogleSheets
      });
    } catch (err) {
      console.error('Failed to load Studio module:', err);
      showIslandToast('Gagal memuat modul Studio', '⚠️');
    }
  }
}

document.addEventListener('DOMContentLoaded', initApp);
