export interface ServerFrame {
  id: number;
  slug: string;
  title: string;
  category: 'modern' | 'cute' | 'vintage' | 'newspaper';
  layout: 'strip3' | 'grid4' | 'single';
  canvas: { width: 1080; height: 1920 };
  slots: { x: number; y: number; w: number; h: number; rotate?: number }[];
  bgColor: string;
  accentColor: string;
  textColor: string;
  borderStyle: 'solid' | 'dashed' | 'film' | 'editorial';
  footerLabel: string;
  badgeText?: string;
  overlayDataUrl?: string;
  usageCount: number;
  authorName: string;
  createdAt: string;
}

export interface ShareItem {
  token: string;
  imageDataUrl: string;
  frameTitle: string;
  createdAt: string;
  expiresAt: string;
}

export interface PaymentOrder {
  orderId: string;
  planId: 'basic' | 'studio' | 'enterprise';
  duration: '7d' | '30d' | '90d';
  currency: 'IDR' | 'USD';
  amount: number;
  method: string;
  email: string;
  status: 'pending' | 'paid' | 'expired';
  licenseKey?: string;
  createdAt: string;
  paidAt?: string;
}

