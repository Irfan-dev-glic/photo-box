export type Locale = 'id' | 'en';
export type ThemeMode = 'dark' | 'light';
export type Duration = '7d' | '30d' | '90d';
export type Currency = 'IDR' | 'USD';

export type FrameCategory = 'modern' | 'cute' | 'vintage' | 'newspaper';
export type FrameLayout = 'strip3' | 'grid4' | 'single';

export interface FrameSlot {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
}

export interface FrameTemplate {
  id: number;
  slug: string;
  title: string;
  category: FrameCategory;
  layout: FrameLayout;
  canvas: { width: 1080; height: 1920 };
  slots: FrameSlot[];
  bgColor: string;
  accentColor: string;
  textColor: string;
  borderStyle: 'solid' | 'dashed' | 'film' | 'editorial';
  footerLabel: string;
  badgeText?: string;
  overlayDataUrl?: string;
  artworkUrl?: string;
  slotRadius?: number;
  usageCount: number;
  authorName: string;
  createdAt?: string;
}

export interface Plan {
  id: 'basic' | 'studio' | 'enterprise';
  name: string;
  tagline: { id: string; en: string };
  prices: Record<Duration, Record<Currency, number>>;
  originalPrices?: Partial<Record<Duration, Record<Currency, number>>>;
  desktopDevices: number;
  cloudRetentionDays: number;
  popular?: boolean;
  features: { id: string[]; en: string[] };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  quote: { id: string; en: string };
  accent: 'lime' | 'pink' | 'cyan' | 'butter';
  outcome: { id: string; en: string };
}

export interface PhotoSticker {
  id: string;
  kind: 'star' | 'heart' | 'spark' | 'glasses' | 'film' | 'crown';
  label: string;
  x: number; // 0..1080
  y: number; // 0..1920
  scale: number;
  rotate: number;
  color: string;
}

export type FilterPresetId = 'normal' | 'bw' | 'kodak' | 'cyber' | 'y2k' | 'contrast';

export interface FilterPreset {
  id: FilterPresetId;
  name: string;
  cssFilter: string;
}

export interface ShareRecord {
  token: string;
  imageDataUrl: string;
  frameTitle: string;
  createdAt: string;
  expiresAt: string;
}
